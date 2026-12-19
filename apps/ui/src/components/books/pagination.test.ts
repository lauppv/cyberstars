import { describe, it, expect, afterEach } from 'vitest';
import {
  blockOfId,
  blocksOf,
  keepsWithNext,
  measure,
  pageOf,
  paginate,
  sectionOf,
  showPage,
} from './pagination';

const box = (top: number, bottom: number) => ({ top, bottom });

describe('paginate', () => {
  it('fills each page with the blocks that fit under its first one', () => {
    const boxes = [box(0, 40), box(50, 90), box(100, 140), box(150, 190)];
    expect(paginate(boxes, 100)).toEqual([
      { start: 0, end: 2 },
      { start: 2, end: 4 },
    ]);
  });

  it('gives a block taller than a page a page of its own', () => {
    const boxes = [box(0, 40), box(50, 400), box(410, 450)];
    expect(paginate(boxes, 100)).toEqual([
      { start: 0, end: 1 },
      { start: 1, end: 2 },
      { start: 2, end: 3 },
    ]);
  });

  it('moves a heading that would end a page to the next one', () => {
    const boxes = [box(0, 40), box(50, 90), box(100, 140)];
    expect(paginate(boxes, 95, [false, true, false])).toEqual([
      { start: 0, end: 1 },
      { start: 1, end: 3 },
    ]);
    // A heading alone on its page stays there
    expect(paginate([box(0, 40), box(50, 400)], 95, [true, false])).toEqual([
      { start: 0, end: 1 },
      { start: 1, end: 2 },
    ]);
  });

  it('makes no page of no blocks', () => {
    expect(paginate([], 100)).toEqual([]);
  });
});

describe('pageOf', () => {
  const pages = [
    { start: 0, end: 2 },
    { start: 2, end: 5 },
  ];
  it('finds the page a block is on', () => {
    expect(pageOf(pages, 0)).toBe(0);
    expect(pageOf(pages, 3)).toBe(1);
  });
  it('takes the last page past the end, the first with none', () => {
    expect(pageOf(pages, 9)).toBe(1);
    expect(pageOf([], 0)).toBe(0);
  });
});

function text(html: string): HTMLElement {
  const el = document.createElement('div');
  el.innerHTML = html;
  document.body.append(el);
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('blocksOf', () => {
  it('takes a list item by item, numbered lists keeping their numbers', () => {
    const el = text(
      '<p>a</p><ol start="3"><li>x</li><li>y</li></ol><ul><li>only</li></ul><ul><li>u</li><li>v</li></ul>',
    );
    const blocks = blocksOf(el);
    expect(blocks.map((b) => b.textContent)).toEqual(['a', 'x', 'y', 'only', 'u', 'v']);
    expect((blocks[1] as HTMLLIElement).value).toBe(3);
    expect((blocks[2] as HTMLLIElement).value).toBe(4);
    expect(blocks[3].tagName).toBe('UL');
  });
});

describe('measure', () => {
  it('reads where each block stands from the top of the text, all shown', () => {
    const el = text('<p>a</p><p hidden>b</p>');
    const blocks = blocksOf(el);
    el.getBoundingClientRect = () => ({ top: 100 }) as DOMRect;
    blocks[0].getBoundingClientRect = () => ({ top: 110, bottom: 130 }) as DOMRect;
    blocks[1].getBoundingClientRect = () => ({ top: 140, bottom: 180 }) as DOMRect;
    expect(measure(el, blocks)).toEqual([box(10, 30), box(40, 80)]);
    expect(blocks[1].hidden).toBe(false);
  });
});

describe('showPage', () => {
  it('shows the page and hides the rest, lists with nothing shown too', () => {
    const el = text('<p>a</p><ul><li>x</li><li>y</li></ul><h2>h</h2><p>b</p>');
    const blocks = blocksOf(el);
    const [list] = el.getElementsByTagName('ul');

    showPage(blocks, { start: 3, end: 5 });
    expect(blocks.map((b) => b.hidden)).toEqual([true, true, true, false, false]);
    expect(list.hidden).toBe(true);
    expect(blocks[3].style.marginTop).toBe('0px');

    showPage(blocks, { start: 2, end: 4 });
    expect(list.hidden).toBe(false);
    expect(blocks[1].hidden).toBe(true);
    expect(blocks[2].style.marginTop).toBe('0px');
    expect(list.style.marginTop).toBe('0px');
    expect(blocks[3].style.marginTop).toBe('');

    // Measuring shows every block again, lists included
    measure(el, blocks);
    expect(blocks.every((b) => !b.hidden)).toBe(true);
    expect(list.hidden).toBe(false);
    expect(list.style.marginTop).toBe('');
  });

  it('hides everything without a page', () => {
    const el = text('<p>a</p>');
    const blocks = blocksOf(el);
    showPage(blocks, undefined);
    expect(blocks[0].hidden).toBe(true);
  });
});

describe('blockOfId and keepsWithNext', () => {
  it('finds the block an id lies in', () => {
    const el = text('<h2 id="top">t</h2><p>a <sup id="fn-1">1</sup></p><p id=\'q"x\'>q</p>');
    const blocks = blocksOf(el);
    expect(blockOfId(blocks, 'top')).toBe(0);
    expect(blockOfId(blocks, 'fn-1')).toBe(1);
    expect(blockOfId(blocks, 'q"x')).toBe(2);
    expect(blockOfId(blocks, 'none')).toBe(-1);
  });

  it('keeps headings with what follows them', () => {
    const el = text('<h3>h</h3><p>p</p>');
    expect(blocksOf(el).map(keepsWithNext)).toEqual([true, false]);
  });
});

describe('sectionOf', () => {
  const el = () =>
    text(
      '<h1 id="top">t</h1><p>a</p><h2 id="one">1</h2><p>b</p><h3 id="deep">d</h3><p>c</p><h2 id="two">2</h2><figure><img id="pic"></figure><section><p id="fn">f</p></section>',
    );

  it('runs from a heading to the next of its level or above', () => {
    const blocks = [...el().children] as HTMLElement[];
    expect(sectionOf(blocks, 'one')).toEqual({ start: 2, end: 6 });
    expect(sectionOf(blocks, 'deep')).toEqual({ start: 4, end: 6 });
    expect(sectionOf(blocks, 'two')).toEqual({ start: 6, end: 9 });
    expect(sectionOf(blocks, 'top')).toEqual({ start: 0, end: 9 });
  });

  it('takes the block of any other id, and the whole text without one', () => {
    const blocks = [...el().children] as HTMLElement[];
    expect(sectionOf(blocks, 'pic')).toEqual({ start: 7, end: 8 });
    expect(sectionOf(blocks, 'fn')).toEqual({ start: 8, end: 9 });
    expect(sectionOf(blocks, undefined)).toEqual({ start: 0, end: 9 });
    expect(sectionOf(blocks, 'nowhere')).toEqual({ start: 0, end: 9 });
  });
});
