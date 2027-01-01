import fs from 'fs';
import path from 'path';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { courseDir } from '@cyberstars/content/paths';
import { WEB_ACTION_KEYS, type WebStep, type WebTestCase } from '@cyberstars/shared/webTests';

const { mockDockerExec, mockConverse, mockCleanAfterRun } = vi.hoisted(() => ({
  mockDockerExec: vi.fn(),
  mockConverse: vi.fn(),
  mockCleanAfterRun: vi.fn(),
}));
vi.mock('@cyberstars-framework/sandbox/docker', () => ({
  dockerExec: (...args: unknown[]) => mockDockerExec(...args),
  dockerConverse: (...args: unknown[]) => mockConverse(...args),
  cleanAfterRun: (...args: unknown[]) => mockCleanAfterRun(...args),
  EMPTY_WORK: 'find /work -mindepth 1 -delete',
}));

const { mockAcquire, mockRelease, mockDestroy, mockIsRunning, mockAcquireSlot } = vi.hoisted(
  () => ({
    mockAcquire: vi.fn(),
    mockRelease: vi.fn(),
    mockDestroy: vi.fn(),
    mockIsRunning: vi.fn(),
    mockAcquireSlot: vi.fn(),
  }),
);
vi.mock('./sandbox.js', () => ({
  sandbox: {
    acquireForRun: (...args: unknown[]) => mockAcquire(...args),
    releaseAfterRun: (...args: unknown[]) => mockRelease(...args),
    destroyOwner: (...args: unknown[]) => mockDestroy(...args),
    isRunning: (...args: unknown[]) => mockIsRunning(...args),
    acquireSlot: (...args: unknown[]) => mockAcquireSlot(...args),
  },
}));

const { judgeStep, judgeWebCase, runWebLessonTests, loadWebTestsSpec } =
  await import('./web-tests.js');
const { runLessonTests } = await import('./lesson-tests.service.js');

// A lesson of three cases, the second and third of one and two steps
const LESSON = 'more-text-tags';
const SOLUTION = fs.readFileSync(path.join(courseDir('web-dev'), `${LESSON}-solution.md`), 'utf8');

beforeEach(() => {
  vi.clearAllMocks();
  mockIsRunning.mockReturnValue(false);
  mockAcquire.mockResolvedValue('container-1');
  mockAcquireSlot.mockResolvedValue(() => {});
  mockDockerExec.mockResolvedValue('');
  mockCleanAfterRun.mockResolvedValue(true);
});

describe('judgeStep', () => {
  const judge = (step: WebStep, seen: object, width = 1280) => judgeStep(step, seen, width);

  it('passes an action that found its element and names one that did not', () => {
    expect(judge({ click: '#add', label: 'the Add button' }, { ok: true })).toBeNull();
    expect(judge({ click: '#add', label: 'the Add button' }, { ok: false })).toEqual({
      kind: 'missing',
      label: 'the Add button',
    });
    expect(judge({ hover: '.card', label: 'a crew card' }, { ok: false })).toEqual({
      kind: 'missing',
      label: 'a crew card',
    });
    expect(judge({ open: 'crew.html' }, { ok: true })).toBeNull();
    expect(judge({ wait: 100 }, { ok: true })).toBeNull();
  });

  it('says an element the check needs is missing', () => {
    for (const step of [
      { exists: 'h1', label: 'a heading' },
      { text: 'h1', equals: 'Hi', label: 'a heading' },
      { attr: 'h1', name: 'id', label: 'a heading' },
      { layout: 'h1', arrange: 'row', label: 'a heading' },
    ] as WebStep[]) {
      expect(judge(step, { count: 0 })).toEqual({ kind: 'missing', label: 'a heading' });
    }
    expect(judge({ exists: 'h1', label: 'a heading' }, { count: 2 })).toBeNull();
  });

  it('counts exactly or at least', () => {
    const exactly = { count: 'li', equals: 3, label: 'crew members' } as const;
    expect(judge(exactly, { count: 3 })).toBeNull();
    expect(judge(exactly, { count: 2 })).toEqual({
      kind: 'count',
      label: 'crew members',
      detail: 'equals',
      expected: '3',
      found: '2',
    });
    const atLeast = { count: 'li', atLeast: 2, label: 'crew members' } as const;
    expect(judge(atLeast, { count: 5 })).toBeNull();
    expect(judge(atLeast, { count: 1 })).toMatchObject({ detail: 'atLeast', found: '1' });
  });

  it('matches a text on any element, with spaces collapsed', () => {
    const step = { text: 'li', equals: 'Ada  Lovelace', label: 'a crew member' } as const;
    expect(judge(step, { count: 2, values: ['Linus', ' Ada Lovelace '] })).toBeNull();
    expect(judge(step, { count: 1, values: ['Linus'] })).toEqual({
      kind: 'text',
      label: 'a crew member',
      detail: 'equals',
      expected: 'Ada Lovelace',
      found: 'Linus',
    });
    const contains = { text: 'p', contains: 'orbit', label: 'the paragraph' } as const;
    expect(judge(contains, { count: 1, values: ['We orbit Earth'] })).toBeNull();
    expect(judge(contains, { count: 1, values: ['We land'] })).toMatchObject({
      detail: 'contains',
    });
    const any = { text: 'p', nonEmpty: true, label: 'the paragraph' } as const;
    expect(judge(any, { count: 1, values: ['  '] })).toMatchObject({ detail: 'nonEmpty' });
    expect(judge(any, { count: 1, values: ['x'] })).toBeNull();
  });

  it('reads an attribute, its case only when asked', () => {
    const lang = { attr: 'html', name: 'lang', equals: 'en', label: 'the page' } as const;
    expect(judge(lang, { count: 1, values: ['en'] })).toBeNull();
    expect(judge(lang, { count: 1, values: ['EN'] })).toMatchObject({ found: 'EN' });
    expect(judge(lang, { count: 1, values: [null] })).toEqual({
      kind: 'attr',
      label: 'the page',
      detail: 'lang',
      expected: 'en',
      found: null,
    });
    const charset = { ...lang, name: 'charset', equals: 'UTF-8', ignoreCase: true } as const;
    expect(judge(charset, { count: 1, values: ['utf-8'] })).toBeNull();
    const present = { attr: 'img', name: 'alt', label: 'the picture' } as const;
    expect(judge(present, { count: 1, values: [''] })).toBeNull();
    expect(judge(present, { count: 1, values: [null] })).toMatchObject({ expected: '' });
  });

  it('compares a computed style', () => {
    const step = { style: 'h1', prop: 'display', equals: 'flex', label: 'the bar' } as const;
    expect(judge(step, { count: 1, values: ['flex'] })).toBeNull();
    expect(judge(step, { count: 1, values: ['block'] })).toMatchObject({
      kind: 'style',
      detail: 'display',
      found: 'block',
    });
  });

  it("reads only the first element's style, every one's with every", () => {
    const first = { style: 'a', prop: 'color', equals: 'red', label: 'a link' } as const;
    expect(judge(first, { count: 2, values: ['red', 'blue'] })).toBeNull();
    const every = { ...first, every: true } as const;
    expect(judge(every, { count: 2, values: ['red', 'red'] })).toBeNull();
    expect(judge(every, { count: 3, values: ['red', 'blue', 'green'] })).toMatchObject({
      kind: 'style',
      found: 'blue',
    });
  });

  it("says a pseudo-element's style is the pseudo-element's", () => {
    const step = {
      style: 'td',
      pseudo: '::before',
      prop: 'content',
      equals: '"✕ "',
      label: 'the start of a status',
    } as const;
    expect(judge(step, { count: 1, values: ['none'] })).toMatchObject({
      detail: '::before content',
      found: 'none',
    });
  });

  it('tells a row from a column, and either from neither', () => {
    const row = { layout: '.card', arrange: 'row', label: 'the cards' } as const;
    const side = [
      { x: 0, y: 0, width: 100, height: 50 },
      { x: 116, y: 0, width: 100, height: 50 },
    ];
    const stacked = [
      { x: 0, y: 0, width: 100, height: 50 },
      { x: 0, y: 66, width: 100, height: 50 },
    ];
    const diagonal = [
      { x: 0, y: 0, width: 100, height: 50 },
      { x: 200, y: 200, width: 100, height: 50 },
    ];
    expect(judge(row, { count: 2, boxes: side })).toBeNull();
    expect(judge(row, { count: 2, boxes: stacked }, 375)).toEqual({
      kind: 'layout',
      label: 'the cards',
      expected: 'row',
      found: 'column',
      width: 375,
    });
    expect(judge({ ...row, arrange: 'column' }, { count: 2, boxes: stacked })).toBeNull();
    expect(judge(row, { count: 2, boxes: diagonal })).toMatchObject({ found: 'mixed' });
    expect(judge(row, { count: 1, boxes: side.slice(0, 1) })).toMatchObject({ found: 'one' });
  });

  it('checks a size against each bound, and that the page fits', () => {
    const step = { size: '.card', minWidth: 100, maxWidth: 300, label: 'a card' } as const;
    const box = (width: number) => ({ count: 1, boxes: [{ x: 0, y: 0, width, height: 10 }] });
    expect(judge(step, box(200))).toBeNull();
    expect(judge(step, box(420))).toEqual({
      kind: 'size',
      label: 'a card',
      detail: 'maxWidth',
      expected: '300',
      found: '420',
      width: 1280,
    });
    expect(judge(step, box(50))).toMatchObject({ detail: 'minWidth' });
    expect(judge({ fits: true }, { scrollWidth: 375 }, 375)).toBeNull();
    expect(judge({ fits: true }, { scrollWidth: 900 }, 375)).toEqual({
      kind: 'fits',
      found: '900',
      width: 375,
    });
  });

  it('passes a message box with the text asked for', () => {
    expect(judge({ alerted: 'Hi crew' }, { dialogs: ['Hello', ' Hi crew '] })).toBeNull();
    expect(judge({ alerted: 'Hi crew' }, { dialogs: ['Hello'] })).toEqual({
      kind: 'alerted',
      expected: 'Hi crew',
      found: 'Hello',
    });
    expect(judge({ alerted: 'Hi crew' }, {})).toMatchObject({ found: null });
    expect(judge({ alerted: 'Hi crew', none: true }, { dialogs: ['Hello'] })).toBeNull();
    expect(judge({ alerted: 'Hi crew', none: true }, { dialogs: ['Hi crew'] })).toEqual({
      kind: 'alerted',
      detail: 'none',
      expected: 'Hi crew',
    });
    expect(judge({ logged: 'ready', none: true }, { logs: ['ready'] })).toMatchObject({
      kind: 'logged',
      detail: 'none',
    });
    expect(judge({ logged: 'ready', none: true }, { logs: [] })).toBeNull();
  });

  it('passes pictures whose files all loaded', () => {
    const step = { loaded: 'img', label: 'the station picture' } as const;
    expect(judge(step, { count: 2, values: ['yes', 'yes'] })).toBeNull();
    expect(judge(step, { count: 2, values: ['yes', 'no'] })).toEqual({
      kind: 'loaded',
      label: 'the station picture',
    });
    expect(judge(step, { count: 0 })).toEqual({ kind: 'missing', label: 'the station picture' });
  });

  it('passes a page the browser shows as a modern one, after <!DOCTYPE html>', () => {
    expect(judge({ doctype: true }, { standards: true })).toBeNull();
    expect(judge({ doctype: true }, { standards: false })).toEqual({ kind: 'doctype' });
  });

  it('passes a style that is anything but a value, or a length within bounds', () => {
    const not = { style: '.card', prop: 'border-top-style', not: 'none', label: 'a card' } as const;
    expect(judge(not, { count: 1, values: ['dashed'] })).toBeNull();
    expect(judge(not, { count: 1, values: ['none'] })).toEqual({
      kind: 'style',
      label: 'a card',
      detail: 'border-top-style',
      expected: 'none',
      compare: 'not',
      found: 'none',
    });
    const room = {
      style: '.card',
      prop: 'padding-top',
      atLeast: 8,
      atMost: 40,
      every: true,
      label: 'a card',
    } as const;
    expect(judge(room, { count: 2, values: ['8px', '12.5px'] })).toBeNull();
    expect(judge(room, { count: 2, values: ['12px', '4px'] })).toMatchObject({
      compare: 'atLeast',
      expected: '8',
      found: '4px',
    });
    expect(judge(room, { count: 1, values: ['64px'] })).toMatchObject({ compare: 'atMost' });
    const font = {
      style: 'body',
      prop: 'font-family',
      endsWith: 'sans-serif',
      label: 'the page',
    } as const;
    expect(judge(font, { count: 1, values: ['Verdana, sans-serif'] })).toBeNull();
    expect(judge(font, { count: 1, values: ['Verdana'] })).toMatchObject({
      compare: 'endsWith',
      expected: 'sans-serif',
      found: 'Verdana',
    });
    // A value that isn't a length in px misses any bound
    expect(judge(room, { count: 1, values: ['auto'] })).toMatchObject({ compare: 'atLeast' });
  });

  it('compares each contrast ratio with the least one', () => {
    const step = { contrast: 'p', atLeast: 4.5, every: true, label: 'a paragraph' } as const;
    expect(judge(step, { count: 2, ratios: [12.1, 4.5] })).toBeNull();
    expect(judge(step, { count: 2, ratios: [12.1, 2.38] })).toEqual({
      kind: 'contrast',
      label: 'a paragraph',
      expected: '4.5',
      found: '2.38',
    });
    const onDark = { ...step, on: 'dark' } as const;
    expect(judge(onDark, { count: 2, ratios: [12, 9], darker: [true, true] })).toBeNull();
    expect(judge(onDark, { count: 2, ratios: [12, 9], darker: [true, false] })).toEqual({
      kind: 'contrast',
      label: 'a paragraph',
      detail: 'on',
      expected: 'dark',
    });
  });

  it('passes elements that differ from the others in at least one property', () => {
    const step = {
      differs: '.warning',
      from: 'p:not(.warning)',
      props: ['color', 'font-weight'],
      fromLabel: 'the other paragraphs',
      label: 'the warnings',
    } as const;
    const others = [
      ['white', '400'],
      ['grey', '400'],
    ];
    expect(
      judge(step, {
        count: 2,
        rows: [
          ['red', '400'],
          ['white', '700'],
        ],
        others,
      }),
    ).toBeNull();
    expect(
      judge(step, {
        count: 2,
        rows: [
          ['red', '400'],
          ['grey', '400'],
        ],
        others,
      }),
    ).toEqual({
      kind: 'differs',
      label: 'the warnings',
      other: 'the other paragraphs',
      detail: 'color, font-weight',
    });
    // Its color is one paragraph's and its weight another's, but it looks like
    // neither of them
    expect(
      judge(step, {
        count: 1,
        rows: [['grey', '700']],
        others: [...others, ['grey', '400'], ['white', '700']],
      }),
    ).toBeNull();
    // With nothing to differ from, they differ
    expect(judge(step, { count: 1, rows: [['white', '400']], others: [] })).toBeNull();
  });

  it('asks for room between the elements along their row or column', () => {
    const step = { layout: '.card', arrange: 'column', gap: 12, label: 'the cards' } as const;
    const column = (gap: number) => ({
      count: 3,
      boxes: [
        { x: 0, y: 0, width: 100, height: 50 },
        { x: 0, y: 66, width: 100, height: 50 },
        { x: 0, y: 116 + gap, width: 100, height: 50 },
      ],
    });
    expect(judge(step, column(12))).toBeNull();
    expect(judge(step, column(0))).toEqual({
      kind: 'gap',
      label: 'the cards',
      expected: '12',
      found: '0',
      width: 1280,
    });
    expect(judge({ ...step, arrange: 'row' }, column(12))).toMatchObject({ kind: 'layout' });
    const tops = { layout: '.card', arrange: 'row', align: 'start', label: 'the cards' } as const;
    const row = (second: number) => ({
      count: 2,
      boxes: [
        { x: 0, y: 0, width: 100, height: 50 },
        { x: 116, y: second, width: 100, height: 80 },
      ],
    });
    expect(judge(tops, row(0.5))).toBeNull();
    expect(judge(tops, row(30))).toEqual({
      kind: 'align',
      label: 'the cards',
      expected: 'row',
      found: '30',
      width: 1280,
    });
  });

  it('tells an element centered in its parent from one off center or as wide', () => {
    const step = { centered: 'main', label: 'the column' } as const;
    const parent = { x: 8, y: 0, width: 1264, height: 900 };
    const at = (x: number, width: number) => ({
      count: 1,
      boxes: [{ x, y: 0, width, height: 900 }, parent],
    });
    expect(judge(step, at(160, 960))).toBeNull();
    expect(judge(step, at(8, 960))).toEqual({
      kind: 'centered',
      label: 'the column',
      found: '0 304',
      width: 1280,
    });
    expect(judge(step, at(8, 1264))).toMatchObject({ kind: 'centered', detail: 'full' });
  });

  it('tells an element as wide as its parent from a narrower one', () => {
    const step = { fills: 'table', label: 'the table' } as const;
    const parent = { x: 8, y: 0, width: 928, height: 900 };
    const at = (width: number) => ({
      count: 1,
      boxes: [{ x: 8, y: 0, width, height: 200 }, parent],
    });
    expect(judge(step, at(928))).toBeNull();
    expect(judge(step, at(410))).toEqual({
      kind: 'fills',
      label: 'the table',
      expected: '928',
      found: '410',
      width: 1280,
    });
  });

  it('wants one h1 and no heading level skipped', () => {
    const h = (...levels: number[]) => ({
      headings: levels.map((level, i) => ({ level, text: `Heading ${i}` })),
    });
    expect(judge({ outline: true }, h(1, 2, 3, 3, 2, 3))).toBeNull();
    expect(judge({ outline: true }, h(1, 2, 4))).toEqual({
      kind: 'outline',
      detail: 'skip',
      expected: 'h2',
      other: 'h4',
      found: 'Heading 2',
    });
    expect(judge({ outline: true }, h(2, 3))).toMatchObject({ detail: 'h1', found: '0' });
    expect(judge({ outline: true }, h(1, 2, 1))).toMatchObject({ detail: 'h1', found: '2' });
  });

  it('reads the console and the page shown', () => {
    expect(judge({ logged: 'ready' }, { logs: ['start', ' ready '] })).toBeNull();
    expect(judge({ logged: 'ready' }, { logs: ['start'] })).toEqual({
      kind: 'logged',
      expected: 'ready',
      found: 'start',
    });
    expect(judge({ logged: 'ready' }, { logs: [] })).toMatchObject({ found: null });
    expect(judge({ noErrors: true }, { errors: [] })).toBeNull();
    expect(judge({ noErrors: true }, { errors: ['x is not defined'] })).toEqual({
      kind: 'errors',
      found: 'x is not defined',
    });
    expect(judge({ at: 'crew.html' }, { page: 'crew.html' })).toBeNull();
    expect(judge({ at: 'crew.html' }, { page: 'index.html' })).toMatchObject({ kind: 'at' });
  });

  it('reads what the page asked for, with which method and what it sent', () => {
    const API = 'https://cyberstars.app/api/practice/starships';
    const requests = [
      { method: 'GET', url: API, body: null },
      { method: 'POST', url: API, body: '{"name":"Comet","crew":{"pilots":2,"cooks":1}}' },
    ];
    expect(judge({ requested: API }, { requests })).toBeNull();
    expect(judge({ requested: API, method: 'get' }, { requests })).toBeNull();
    // An address as the browser writes it
    expect(
      judge(
        { requested: 'https://cyberstars.app' },
        { requests: [{ method: 'GET', url: 'https://cyberstars.app/', body: null }] },
      ),
    ).toBeNull();
    expect(
      judge(
        { requested: API, method: 'POST', json: { crew: { cooks: 1, pilots: 2 }, name: 'Comet' } },
        { requests },
      ),
    ).toBeNull();
    expect(
      judge({ requested: API, method: 'POST', json: { name: 'Aurora' } }, { requests }),
    ).toEqual({
      kind: 'requested',
      detail: 'field',
      other: `POST ${API}`,
      expected: 'name: "Aurora"',
      found: 'name: "Comet"',
    });
    expect(
      judge({ requested: API, method: 'POST', json: { class: 'Cargo' } }, { requests }),
    ).toMatchObject({
      found: null,
    });
    expect(judge({ requested: API, method: 'PUT' }, { requests })).toEqual({
      kind: 'requested',
      detail: 'method',
      other: API,
      expected: 'PUT',
      found: 'POST',
    });
    expect(judge({ requested: `${API}/2` }, { requests })).toEqual({
      kind: 'requested',
      other: `${API}/2`,
      found: `POST ${API}`,
    });
    expect(judge({ requested: API }, { requests: [] })).toMatchObject({ found: null });
    expect(judge({ requested: API, method: 'DELETE', none: true }, { requests })).toBeNull();
    expect(judge({ requested: API, method: 'POST', none: true }, { requests })).toEqual({
      kind: 'requested',
      detail: 'none',
      other: `POST ${API}`,
    });
    const plain = [{ method: 'POST', url: API, body: 'name=Comet' }];
    expect(judge({ requested: API, json: { name: 'Comet' } }, { requests: plain })).toEqual({
      kind: 'requested',
      detail: 'notJson',
      other: API,
      found: 'name=Comet',
    });
    expect(
      judge(
        { requested: API, json: {} },
        { requests: [{ method: 'POST', url: API, body: '[1]' }] },
      ),
    ).toMatchObject({ detail: 'notJson' });
  });

  it('reads what the last form sent, or that none was', () => {
    const forms = [
      [['name', 'Noah']],
      [
        ['name', 'Ida'],
        ['extras', 'meal'],
        ['extras', 'wifi'],
      ],
    ];
    expect(judge({ sent: { name: 'Ida', extras: 'wifi' } }, { forms })).toBeNull();
    expect(judge({ sent: {} }, { forms })).toBeNull();
    expect(judge({ sent: { name: 'Noah' } }, { forms })).toEqual({
      kind: 'sent',
      detail: 'field',
      other: 'name',
      expected: 'Noah',
      found: 'Ida',
    });
    expect(judge({ sent: { seat: 'window' } }, { forms })).toMatchObject({ found: null });
    expect(judge({ sent: {} }, { forms: [] })).toEqual({ kind: 'sent', detail: 'none' });
    expect(judge({ notSent: true }, { forms: [] })).toBeNull();
    expect(judge({ notSent: true }, { forms })).toEqual({
      kind: 'sent',
      detail: 'sent',
      found: 'name=Ida&extras=meal&extras=wifi',
    });
  });

  it("reads a field's value and a box's tick", () => {
    const field = (step: object, value: string) =>
      judge({ value: '#name', label: 'the name', ...step } as WebStep, {
        count: 1,
        values: [value],
      });
    expect(field({ equals: 'Ida' }, ' Ida ')).toBeNull();
    expect(field({ equals: 'Ida' }, 'Noah')).toMatchObject({ kind: 'value', detail: 'equals' });
    expect(field({ contains: 'da' }, 'Ida')).toBeNull();
    expect(field({ nonEmpty: true }, '')).toMatchObject({ detail: 'nonEmpty' });
    expect(field({ empty: true }, '')).toBeNull();
    expect(field({ empty: true }, 'x')).toMatchObject({ detail: 'empty', found: 'x' });
    expect(judge({ checked: '#meal', label: 'the box' }, { count: 1, checked: true })).toBeNull();
    expect(
      judge({ checked: '#meal', off: true, label: 'the box' }, { count: 1, checked: true }),
    ).toEqual({
      kind: 'checked',
      label: 'the box',
      expected: 'off',
    });
    expect(judge({ checked: '#meal', label: 'the box' }, { count: 0 })).toEqual({
      kind: 'missing',
      label: 'the box',
    });
  });

  it('judges a video or a sound: playing, muted, loaded', () => {
    expect(judge({ playing: 'video', label: 'the video' }, { count: 1, playing: true })).toBeNull();
    expect(judge({ playing: 'video', label: 'the video' }, { count: 1, playing: false })).toEqual({
      kind: 'playing',
      label: 'the video',
      expected: 'on',
    });
    expect(
      judge({ playing: 'video', off: true, label: 'the video' }, { count: 1, playing: false }),
    ).toBeNull();
    expect(judge({ muted: 'video', label: 'the video' }, { count: 1, muted: false })).toEqual({
      kind: 'muted',
      label: 'the video',
      expected: 'on',
    });
    expect(
      judge({ muted: 'video', off: true, label: 'the video' }, { count: 1, muted: false }),
    ).toBeNull();
    expect(
      judge({ loaded: 'video, track', label: 'the video' }, { count: 2, values: ['yes', 'media'] }),
    ).toEqual({ kind: 'loaded', label: 'the video', detail: 'media' });
    expect(judge({ loaded: 'img', label: 'the picture' }, { count: 1, values: ['no'] })).toEqual({
      kind: 'loaded',
      label: 'the picture',
    });
  });

  it('judges whether an animation runs', () => {
    const on = { animated: '.live', label: 'the live label' };
    const off = { animated: '.live', off: true as const, label: 'the live label' };
    expect(judge(on, { count: 1, values: ['pulse'] })).toBeNull();
    expect(judge(on, { count: 1, values: [] })).toEqual({
      kind: 'animated',
      label: 'the live label',
      expected: 'on',
    });
    expect(judge(off, { count: 1, values: [] })).toBeNull();
    expect(judge(off, { count: 1, values: ['pulse', 'glow'] })).toEqual({
      kind: 'animated',
      label: 'the live label',
      expected: 'off',
      found: 'pulse, glow',
    });
  });

  it('judges where the focus is and which file a picture shows', () => {
    const focus = { focused: '#task', label: 'the new task' };
    expect(judge(focus, { count: 1, focused: true, values: [null] })).toBeNull();
    expect(judge(focus, { count: 1, focused: false, values: ['<button>'] })).toEqual({
      kind: 'focused',
      label: 'the new task',
      found: '<button>',
    });
    expect(judge(focus, { count: 0 })).toEqual({ kind: 'missing', label: 'the new task' });
    const shows = { shows: 'img', file: 'img/earth-small.jpg', label: 'the photo' };
    expect(judge(shows, { count: 1, values: ['img/earth-small.jpg'] })).toBeNull();
    expect(judge(shows, { count: 1, values: ['img/earth-large.jpg'] })).toEqual({
      kind: 'shows',
      label: 'the photo',
      expected: 'img/earth-small.jpg',
      found: 'img/earth-large.jpg',
    });
  });

  it('tells an element in the window from one out of it, and one on top from one covered', () => {
    const box = (y: number) => ({
      count: 1,
      boxes: [{ x: 0, y, width: 100, height: 60 }],
      windowHeight: 800,
    });
    const header = { inView: 'header', label: 'the header' };
    expect(judge(header, box(0))).toBeNull();
    expect(judge(header, box(-40))).toEqual({
      kind: 'inView',
      label: 'the header',
      expected: 'in',
      found: '40',
    });
    expect(judge(header, box(780))).toMatchObject({ found: '40' });
    expect(judge({ ...header, out: true }, box(-60))).toBeNull();
    expect(judge({ ...header, out: true }, box(-30))).toMatchObject({ expected: 'out' });
    expect(judge({ ...header, out: true }, box(800))).toBeNull();
    const top = { onTop: '.badge', label: 'the badge' };
    expect(judge(top, { count: 1, values: [''] })).toBeNull();
    expect(judge(top, { count: 1, values: ['<div class="ad">'] })).toEqual({
      kind: 'onTop',
      label: 'the badge',
      found: '<div class="ad">',
    });
    expect(judge(top, { count: 1, values: [null] })).toMatchObject({ found: null });
  });

  it('wants each element against its side of its box, inside it', () => {
    const card = { x: 0, y: 0, width: 300, height: 200 };
    const step = {
      against: '.badge',
      in: '.card',
      side: 'top right',
      inLabel: 'its card',
      label: 'the badge',
    } as const;
    const at = (x: number, y: number) => ({ x, y, width: 40, height: 20 });
    expect(judge(step, { count: 1, pairs: [[at(252, 8), card]] })).toBeNull();
    expect(judge(step, { count: 1, pairs: [[at(8, 8), card]] })).toEqual({
      kind: 'against',
      label: 'the badge',
      other: 'its card',
      detail: 'top right',
      expected: '24',
      found: '252',
    });
    expect(judge({ ...step, within: 260 }, { count: 1, pairs: [[at(8, 8), card]] })).toBeNull();
    expect(judge(step, { count: 1, pairs: [[at(270, 8), card]] })).toMatchObject({
      detail: 'outside',
    });
    expect(judge(step, { count: 1, pairs: [[at(252, 8), null]] })).toMatchObject({
      detail: 'none',
    });
    // Every badge, not only the first
    expect(
      judge(step, {
        count: 2,
        pairs: [
          [at(252, 8), card],
          [at(252, 150), card],
        ],
      }),
    ).toMatchObject({ found: '150' });
  });

  it('reads the order elements show in, as a page is read', () => {
    const step = { order: ['#a', '#b', '#c'], label: 'the links' };
    const row = (xs: number[]) => xs.map((x) => ({ x, y: 0, width: 50, height: 20 }));
    const seen = (boxes: object[]) => ({ count: 3, boxes, values: ['A', 'B', 'C'] });
    expect(judge(step, seen(row([0, 60, 120])))).toBeNull();
    expect(judge(step, seen(row([120, 60, 0])))).toEqual({
      kind: 'order',
      label: 'the links',
      expected: 'A, B, C',
      found: 'C, B, A',
    });
    // A row below comes after, wherever it starts
    const wrapped = [...row([0, 60]), { x: 0, y: 30, width: 50, height: 20 }];
    expect(judge(step, seen(wrapped))).toBeNull();
  });

  it('wants elements that wrap: several rows, side by side in one, none sticking out', () => {
    const parent = { x: 0, y: 0, width: 300, height: 100 };
    const item = (x: number, y: number) => ({ x, y, width: 100, height: 40 });
    const step = { wraps: '.tag', label: 'the tags' };
    const seen = (items: object[]) => ({ count: items.length, boxes: [parent, ...items] });
    expect(judge(step, seen([item(0, 0), item(100, 0), item(0, 40)]))).toBeNull();
    expect(judge(step, seen([item(0, 0), item(100, 0), item(200, 0)]))).toMatchObject({
      kind: 'wraps',
      detail: 'one',
      width: 1280,
    });
    expect(judge(step, seen([item(0, 0), item(0, 40), item(0, 80)]))).toMatchObject({
      detail: 'column',
    });
    expect(judge(step, seen([item(0, 0), item(250, 0), item(0, 40)]))).toMatchObject({
      detail: 'out',
    });
  });

  it('tells an element that shows from a hidden one', () => {
    expect(judge({ visible: '#menu', label: 'the menu' }, { count: 1, shown: [true] })).toBeNull();
    expect(judge({ visible: '#menu', label: 'the menu' }, { count: 1, shown: [false] })).toEqual({
      kind: 'visible',
      label: 'the menu',
      expected: 'visible',
    });
    expect(
      judge({ hidden: '.extra', label: 'extras' }, { count: 2, shown: [false, false] }),
    ).toBeNull();
    expect(
      judge({ hidden: '.extra', label: 'extras' }, { count: 2, shown: [false, true] }),
    ).toEqual({
      kind: 'visible',
      label: 'extras',
      expected: 'hidden',
    });
  });

  it('passes a scroll and names a list without the option to select', () => {
    expect(judge({ scroll: 'end' }, { ok: true })).toBeNull();
    expect(
      judge({ select: '#seat', option: 'window', label: 'the seat list' }, { ok: false }),
    ).toEqual({
      kind: 'missing',
      label: 'the seat list',
    });
  });
});

describe('judgeWebCase', () => {
  const pages = new Set(['index.html']);
  const testCase = (extra: Partial<WebTestCase> = {}): WebTestCase => ({
    name: 'The heading',
    visible: true,
    steps: [
      { exists: 'h1', label: 'a heading' },
      { text: 'h1', equals: 'Hi', label: 'the heading' },
    ],
    ...extra,
  });

  it('passes a case whose every step is as asked', () => {
    const ran = { steps: [{ count: 1 }, { count: 1, values: ['Hi'] }] };
    expect(judgeWebCase(testCase(), 0, ran, pages)).toEqual({
      index: 0,
      name: 'The heading',
      visible: true,
      passed: true,
    });
  });

  it('stops at the first step that fails, and a hidden case keeps its expected value', () => {
    const ran = { steps: [{ count: 1 }, { count: 1, values: ['Hello'] }] };
    expect(judgeWebCase(testCase(), 0, ran, pages).web).toMatchObject({ expected: 'Hi' });
    const hidden = judgeWebCase(testCase({ visible: false }), 1, ran, pages);
    expect(hidden).toMatchObject({ passed: false, visible: false });
    expect(hidden.web).toEqual({
      kind: 'text',
      label: 'the heading',
      detail: 'equals',
      found: 'Hello',
      hidden: true,
    });
  });

  it('marks a failure from a Romanian spec, whose labels are Romanian', () => {
    const ran = { steps: [{ count: 0 }] };
    expect(judgeWebCase(testCase(), 0, ran, pages, 'ro').web).toEqual({
      kind: 'missing',
      label: 'a heading',
      lang: 'ro',
    });
  });

  it('says a page the site lacks is missing', () => {
    expect(judgeWebCase(testCase({ page: 'crew.html' }), 0, { steps: [] }, pages).web).toEqual({
      kind: 'missing',
      label: 'crew.html',
    });
  });

  it('reports a stuck page as a timeout and a crashed one as using too much memory', () => {
    expect(
      judgeWebCase(testCase(), 0, { steps: [{ count: 1 }], timedOut: true }, pages),
    ).toMatchObject({ passed: false, error: 'timeout' });
    expect(judgeWebCase(testCase(), 0, { steps: [], crashed: true }, pages).web).toEqual({
      kind: 'memory',
    });
    // A failed step before the stall is what the student needs to hear
    const early = { steps: [{ count: 0 }], timedOut: true };
    expect(judgeWebCase(testCase(), 0, early, pages).web).toMatchObject({ kind: 'missing' });
  });

  it('refuses a runner that stopped short for no reason', () => {
    expect(() => judgeWebCase(testCase(), 0, { steps: [{ count: 1 }] }, pages)).toThrow(
      'Test run failed',
    );
  });
});

// Plays the runner: a header, then a line per case while the server says next
function stubRunner(header: object, lines: object[]) {
  const replies: (string | null)[] = [];
  mockConverse.mockImplementationOnce(
    async (_args: string[], _timeout: number, onLine: (line: string) => string | null) => {
      onLine(JSON.stringify(header));
      for (const line of lines) {
        const reply = onLine(JSON.stringify(line));
        replies.push(reply);
        if (reply !== 'next') return;
      }
    },
  );
  return replies;
}

// What the lesson's runner reports for its reference site
const PASSING = [
  {
    steps: [
      { count: 1, values: ['2'] },
      { count: 1, values: ['Water left: 900 litres of H2O.'] },
    ],
  },
  { steps: [{ count: 1, values: ['5'] }] },
  {
    steps: [
      { count: 1, values: ['Docking fee: 20 credits a day.'] },
      { count: 1, values: ['Friday'] },
    ],
  },
];

describe('runWebLessonTests', () => {
  it('loads the spec of a web lesson, with no Romanian one yet', () => {
    expect(loadWebTestsSpec('web-dev', LESSON)?.cases.length).toBe(3);
    expect(loadWebTestsSpec('web-dev', LESSON, 'ro')?.cases.length).toBe(3);
    expect(loadWebTestsSpec('web-dev', 'nope')).toBeNull();
  });

  it("runs the site in the owner's web sandbox and passes it", async () => {
    const replies = stubRunner({ ready: true }, PASSING);
    const result = await runWebLessonTests('user:1', 'web-dev', LESSON, SOLUTION);
    expect(result).toMatchObject({ status: 'passed', passedCount: 3, total: 3 });
    expect(result.cases.map((c) => c.name)).toEqual([
      "Water's formula has its 2 low",
      'A power is up high',
      'A side note is small and a word is highlighted',
    ]);
    expect(replies).toEqual(['next', 'next', 'next']);
    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'web', undefined, undefined);
    // The runner, then the payload: the site and the steps, no expected value
    const payload = JSON.parse(mockDockerExec.mock.calls[1][2]);
    expect(payload.files['index.html']).toContain('<title>Station Log</title>');
    expect(payload.cases[0]).toMatchObject({ page: 'index.html', width: 1280 });
    expect(payload.actions).toEqual([...WEB_ACTION_KEYS]);
    expect(mockConverse.mock.calls[0][0]).toEqual([
      'exec',
      '-i',
      'container-1',
      'node',
      '/work/_runner.cjs',
      '/work/_payload.json',
    ]);
    expect(mockCleanAfterRun).toHaveBeenCalledWith('container-1');
    expect(mockRelease).toHaveBeenCalledWith('user:1', 'container-1');
  });

  it("removes a sandbox that couldn't be emptied after the run, and still answers", async () => {
    stubRunner({ ready: true }, PASSING);
    mockCleanAfterRun.mockResolvedValue(false);
    const result = await runWebLessonTests('user:1', 'web-dev', LESSON, SOLUTION);
    expect(result.status).toBe('passed');
    expect(mockDestroy).toHaveBeenCalledWith('user:1', 'container-1');
    expect(mockRelease).not.toHaveBeenCalled();
  });

  it('stops at the first failing case and says why', async () => {
    const replies = stubRunner({ ready: true }, [
      PASSING[0],
      { steps: [{ count: 1, values: [''] }] },
    ]);
    const result = await runWebLessonTests('user:1', 'web-dev', LESSON, SOLUTION);
    expect(result).toMatchObject({ status: 'failed', passedCount: 1, total: 3 });
    expect(result.cases[1].web).toMatchObject({ kind: 'text', detail: 'nonEmpty', found: '' });
    expect(replies).toEqual(['next', 'stop']);
  });

  it('serves a lesson image from the course assets and leaves out a path it may not have', async () => {
    stubRunner({ ready: true }, PASSING);
    const site = `${SOLUTION}\`\`\`image img/none.png\n\`\`\`\n\`\`\`html ../evil.html\nx\n\`\`\`\n`;
    await runWebLessonTests('user:1', 'web-dev', LESSON, site);
    const payload = JSON.parse(mockDockerExec.mock.calls[1][2]);
    expect(Object.keys(payload.files)).toEqual(['index.html']);
  });

  it('drops the sandbox when the browser does not start', async () => {
    stubRunner({ launchError: 'no browser' }, []);
    await expect(runWebLessonTests('user:1', 'web-dev', LESSON, SOLUTION)).rejects.toThrow(
      'Test run failed',
    );
    expect(mockDestroy).toHaveBeenCalledWith('user:1', 'container-1');
    expect(mockRelease).not.toHaveBeenCalled();
  });

  it('refuses a second run of the same owner and a lesson without tests', async () => {
    mockIsRunning.mockReturnValue(true);
    await expect(runWebLessonTests('user:1', 'web-dev', LESSON, SOLUTION)).rejects.toThrow(
      'A run is already in progress',
    );
    await expect(runWebLessonTests('user:1', 'web-dev', 'nope', SOLUTION)).rejects.toThrow(
      'This lesson has no tests',
    );
  });

  it('is what Run Tests runs on a web course', async () => {
    stubRunner({ ready: true }, PASSING);
    const { signal } = new AbortController();
    const result = await runLessonTests(
      'guest:g',
      'web-dev',
      LESSON,
      SOLUTION,
      'en',
      undefined,
      undefined,
      null,
      signal,
    );
    expect(result.status).toBe('passed');
    expect(mockAcquire).toHaveBeenCalledWith('guest:g', 'web', undefined, signal);
    expect(mockAcquireSlot).toHaveBeenCalledWith({ onWait: expect.any(Function), signal });
  });
});
