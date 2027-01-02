// The web judge's runner (CYB-110), run in the web sandbox (cyberstars-web-sandbox:
// Node, playwright-core and a headless Chromium) as `node /work/_runner.cjs
// /work/_payload.json`. It serves the student's site from memory on its own
// origin, opens each case's page in a fresh browser context at the case's
// width, walks its steps and prints what the page had at each one. It never
// decides a verdict: the server compares what it prints with what the mission
// asks, so no expected value enters the sandbox.
//
// Protocol, as the other runners: a header line ({ ready: true }, or
// { launchError } when the browser didn't start), then one JSON line per case,
// { steps: [observation...], timedOut?, crashed? }, after which it waits for
// "next" or "stop" on stdin.
'use strict';

const fs = require('fs');
const readline = require('readline');
const { chromium } = require('playwright-core');

const ORIGIN = 'http://site.test';

const TYPES = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  webp: 'image/webp',
  vtt: 'text/vtt; charset=utf-8',
  webm: 'video/webm',
  mp3: 'audio/mpeg',
};

function typeOf(path) {
  const dot = path.lastIndexOf('.');
  return TYPES[dot < 0 ? '' : path.slice(dot + 1).toLowerCase()] || 'application/octet-stream';
}

function print(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

// The server's replies, one line each
const replies = [];
const waiting = [];
readline.createInterface({ input: process.stdin }).on('line', (line) => {
  const next = waiting.shift();
  if (next) next(line.trim());
  else replies.push(line.trim());
});
function reply() {
  if (replies.length) return Promise.resolve(replies.shift());
  return new Promise((resolve) => waiting.push(resolve));
}

class StepTimeout extends Error {}
class PageCrash extends Error {}

// Chromium says a page ran out of its JavaScript heap on its stderr
// ("V8 javascript OOM"). Its renderer is meant to die then, which Playwright
// reports as a crash, but on some hosts (GitHub's runners) it stays up at full
// CPU and no crash ever comes, so the case would read as a timeout. The line is
// taken as the crash. Cases run one at a time, so it is the open case's page.
const outOfMemory = { listener: null };

function within(promise, ms) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new StepTimeout()), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

// The path of a site address: `/` and a folder open their index.html. An
// address the page made up (`%E0`) is no file of the site, not a crash
function sitePath(url) {
  let path;
  try {
    path = decodeURIComponent(url.pathname.slice(1));
  } catch {
    return url.pathname.slice(1);
  }
  if (path === '' || path.endsWith('/')) path += 'index.html';
  return path;
}

function body(file) {
  return typeof file === 'string' ? file : Buffer.from(file.base64, 'base64');
}

async function serve(context, files, answers, practiceApi, hold) {
  // A page closed while a request was still being answered (the next case,
  // a stuck page) must not take the run down with it
  await context.route('**/*', (route) =>
    answer(route, files, answers, practiceApi, hold).catch(() => {}),
  );
}

// The address a case knows a request by. The practice API's `?wait=` only
// holds its answer a while, which a case's own `delay` does here, so an
// address with it is the one without (CYB-115)
function caseAddress(href, practiceApi) {
  if (!practiceApi || !href.startsWith(`${practiceApi}/`)) return href;
  try {
    const url = new URL(href);
    url.searchParams.delete('wait');
    return url.href;
  } catch {
    return href;
  }
}

// The fixed answer to a request: the one for its method and address first,
// then the one for the address alone
function fixedAnswer(answers, method, href) {
  const own = `${method.toUpperCase()} ${href}`;
  if (Object.hasOwn(answers, own)) return answers[own];
  return Object.hasOwn(answers, href) ? answers[href] : undefined;
}

// Every request of the page: a file of the site, a fixed answer, or nothing
// (async, so a throw comes back as a rejection the route catches)
async function answer(route, files, answers, practiceApi, hold) {
  const request = route.request();
  let url;
  try {
    url = new URL(request.url());
  } catch {
    return route.abort('blockedbyclient');
  }
  if (url.origin === ORIGIN) {
    const path = sitePath(url);
    const file = Object.hasOwn(files, path) ? files[path] : undefined;
    if (file === undefined) {
      return route.fulfill({ status: 404, contentType: 'text/plain', body: 'Not found' });
    }
    return route.fulfill({ status: 200, contentType: typeOf(path), body: body(file) });
  }
  const fixed = fixedAnswer(answers, request.method(), caseAddress(url.href, practiceApi));
  if (fixed) {
    // Held a while, so the page shows what it shows while it waits
    if (fixed.delay > 0) await hold(request, fixed.delay);
    return route.fulfill({
      status: fixed.status ?? 200,
      contentType: fixed.type ?? 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: fixed.body,
    });
  }
  // Nothing leaves the sandbox; an address the case didn't answer fails
  return route.abort('internetdisconnected');
}

const MAX_ELEMENTS = 50;
// A frame of a fixed clock, as its requestAnimationFrame counts it
const FRAME_MS = 16;

// The preview's PREVIEW_TEXT_LIMIT, the most one console line carries
const CONSOLE_LIMIT = 2_000;

// The page's console writes its lines as the preview's console does
// (previewPrelude.ts), so a mission's line reads the same in both: an element as
// <h1>, a list as [1, "two"], an object as {name: "Ana"}. Runs in the page, before its scripts
function consoleAsPreview(limit) {
  const show = (v, depth) => {
    if (typeof v === 'string') return depth === 0 ? v : JSON.stringify(v);
    if (v === undefined) return 'undefined';
    if (typeof v === 'function') return `function ${v.name || ''}()`;
    if (typeof v === 'symbol' || typeof v === 'bigint') return String(v);
    if (v === null || typeof v !== 'object') return String(v);
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (v instanceof Element) return `<${v.tagName.toLowerCase()}>`;
    if (v instanceof Promise) return 'Promise {…}';
    if (depth > 3) return Array.isArray(v) ? '[…]' : '{…}';
    if (Array.isArray(v)) return `[${v.map((x) => show(x, depth + 1)).join(', ')}]`;
    const entries = Object.keys(v).map((key) => `${key}: ${show(v[key], depth + 1)}`);
    return `{${entries.join(', ')}}`;
  };
  const write = (value) => {
    try {
      return show(value, 0);
    } catch {
      return String(value);
    }
  };
  for (const level of ['log', 'info', 'warn', 'error', 'debug']) {
    const own = console[level].bind(console);
    console[level] = (...args) => {
      const text = args.map(write).join(' ');
      own(text.length > limit ? `${text.slice(0, limit)}…` : text);
    };
  }
}

// A form sent stays on its page and its fields are noted, as the preview's
// prelude does (previewPrelude.ts): last in line, so a page that handles the
// submit itself (preventDefault) keeps it. Runs in the page, before its scripts
function formsAsPreview() {
  // A form the browser refuses stays refused and its fields :user-invalid, but
  // the browser's own message bubble isn't drawn: in the sandbox's read-only
  // container it hangs the next page. So the focus stays where it was, where
  // the preview moves it to the first refused field
  window.addEventListener('invalid', (event) => event.preventDefault(), true);
  window.addEventListener('submit', (event) => {
    if (event.defaultPrevented || !(event.target instanceof HTMLFormElement)) return;
    event.preventDefault();
    const fields = [];
    new FormData(event.target).forEach((value, key) => {
      fields.push([key, typeof value === 'string' ? value : value.name]);
    });
    window.__cyberstarsFormSent(fields);
  });
}

// Reads the page again until `done` holds or 2 s have gone by. The waiting is
// Node's own: a case with a clock fakes the page's timers, and a page paused
// there would never wake a wait of its own
async function waitFor(page, read, done) {
  const until = Date.now() + 2000;
  let value = await read();
  while (!done(value) && Date.now() < until) {
    await page.waitForTimeout(50);
    value = await read();
  }
  return value;
}

async function observe(page, step, seen, files) {
  if ('fits' in step) {
    return { scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth) };
  }
  if ('doctype' in step) {
    return { standards: await page.evaluate(() => document.compatMode === 'CSS1Compat') };
  }
  if ('logged' in step) return { logs: [...seen.logs] };
  if ('alerted' in step) return { dialogs: [...seen.dialogs] };
  if ('noErrors' in step) return { errors: [...seen.errors] };
  if ('at' in step) return { page: sitePath(new URL(page.url())) };
  if ('sent' in step || 'notSent' in step) return { forms: [...seen.forms] };
  if ('requested' in step) return { requests: [...seen.requests] };
  if ('order' in step) {
    const read = [];
    for (const selector of step.order) {
      const first = page.locator(`css=${selector}`).first();
      if ((await first.count()) === 0) return { count: 0 };
      read.push(
        await first.evaluate((el) => ({
          box: ((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height }))(
            el.getBoundingClientRect(),
          ),
          text: (el.innerText ?? el.textContent ?? '').replace(/\s+/g, ' ').trim(),
        })),
      );
    }
    return {
      count: read.length,
      boxes: read.map((r) => r.box),
      values: read.map((r) => r.text),
    };
  }
  if ('outline' in step) {
    const headings = await page.evaluate(() =>
      [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) => ({
        level: Number(h.tagName[1]),
        text: (h.innerText ?? h.textContent ?? '').replace(/\s+/g, ' ').trim(),
      })),
    );
    return { headings };
  }

  const selector =
    step.exists ??
    step.count ??
    step.text ??
    step.attr ??
    step.style ??
    step.contrast ??
    step.differs ??
    step.layout ??
    step.centered ??
    step.fills ??
    step.loaded ??
    step.value ??
    step.checked ??
    step.playing ??
    step.muted ??
    step.animated ??
    step.focused ??
    step.shows ??
    step.inView ??
    step.onTop ??
    step.against ??
    step.wraps ??
    step.visible ??
    step.hidden ??
    step.size;
  const elements = page.locator(`css=${selector}`);
  const count = await elements.count();
  if ('exists' in step || 'count' in step || count === 0) return { count };
  // What the page shows as an element's text: spaces collapsed, as it reads
  if ('text' in step) {
    const values = await elements.evaluateAll(
      (els, max) =>
        els
          .slice(0, max)
          .map((el) => (el.innerText ?? el.textContent ?? '').replace(/\s+/g, ' ').trim()),
      MAX_ELEMENTS,
    );
    return { count, values };
  }
  // Whether each picture's file was found and drawn, each video's or sound's
  // read so it can play, and each track's words read (`media` when not)
  if ('loaded' in step) {
    // A track loads only once it is on, shown or not
    await elements.evaluateAll((els, max) => {
      for (const el of els.slice(0, max)) {
        if (el instanceof HTMLTrackElement && el.track.mode === 'disabled')
          el.track.mode = 'hidden';
      }
    }, MAX_ELEMENTS);
    const read = () =>
      elements.evaluateAll(
        (els, max) =>
          els.slice(0, max).map((el) => {
            if (el instanceof HTMLMediaElement) {
              if (el.readyState >= 1 && !el.error) return 'yes';
              if (el.error !== null || el.networkState === 3) return 'media';
              // preload="none" reads nothing until it plays: the file it
              // picked is all there is to know, looked up in the site below
              if (el.preload === 'none' && el.networkState === 1 && el.currentSrc) {
                return { file: el.currentSrc };
              }
              return 'wait';
            }
            if (el instanceof HTMLTrackElement) {
              if (el.readyState === 2) return 'yes';
              return el.readyState === 3 ? 'media' : 'wait';
            }
            return el.complete && el.naturalWidth > 0 ? 'yes' : 'no';
          }),
        MAX_ELEMENTS,
      );
    const values = await waitFor(page, read, (vs) => !vs.includes('wait'));
    return {
      count,
      values: values.map((v) => {
        if (v === 'wait') return 'media';
        if (typeof v === 'string') return v;
        const url = new URL(v.file);
        return url.origin === ORIGIN && Object.hasOwn(files, sitePath(url)) ? 'yes' : 'media';
      }),
    };
  }
  if ('attr' in step) {
    return { count, values: [await elements.first().getAttribute(step.name)] };
  }
  // The first element's style, or with `every` each one's
  if ('style' in step) {
    const bounded = step.atLeast !== undefined || step.atMost !== undefined;
    const values = await elements.evaluateAll(
      (els, [prop, pseudo, max, bounded]) =>
        els.slice(0, max).map((el) => {
          const style = getComputedStyle(el, pseudo);
          const value = style.getPropertyValue(prop);
          // A background color left transparent under a gradient or a picture
          // isn't a missing background: it reads as the picture
          if (prop === 'background-color' && value === 'rgba(0, 0, 0, 0)') {
            const image = style.getPropertyValue('background-image');
            if (image !== 'none') return image;
          }
          // A corner's radius as a length: a percentage is of the box's width
          // across and its height down ("50%" on a square makes a circle), an
          // elliptical corner ("12px 8px") is as round as its smaller radius.
          // Not a pseudo-element's, whose box isn't the element's. The
          // browser scaling down radii too big for their side is left out:
          // it only ever takes a big radius down
          if (bounded && !pseudo && /^border-.+-radius$/.test(prop)) {
            const box = el.getBoundingClientRect();
            const parts = value.trim().split(/\s+/);
            const px = [0, 1].map((i) => {
              const part = parts[i] ?? parts[0];
              const size = i === 0 ? box.width : box.height;
              if (part.endsWith('%')) return (parseFloat(part) / 100) * size;
              return part.endsWith('px') ? parseFloat(part) : NaN;
            });
            if (px.every((n) => Number.isFinite(n))) {
              return `${Math.round(Math.min(...px) * 100) / 100}px`;
            }
          }
          return value;
        }),
      [step.prop, step.pseudo ?? null, step.every ? MAX_ELEMENTS : 1, bounded],
    );
    return { count, values };
  }
  if ('contrast' in step) {
    const read = await elements.evaluateAll(contrastRatios, step.every ? MAX_ELEMENTS : 1);
    return { count, ratios: read.map((r) => r.ratio), darker: read.map((r) => r.darker) };
  }
  // Each element's values of the props, then each of the others'
  if ('differs' in step) {
    const [rows, others] = await Promise.all([
      elements.evaluateAll(differsRows, [step.props, MAX_ELEMENTS]),
      page.locator(`css=${step.from}`).evaluateAll(differsRows, [step.props, MAX_ELEMENTS]),
    ]);
    return { count, rows, others };
  }
  // What a field holds now, not what its HTML says
  if ('value' in step) {
    const value = await elements.first().evaluate((el) => ('value' in el ? String(el.value) : ''));
    return { count, values: [value] };
  }
  if ('checked' in step) {
    return { count, checked: await elements.first().evaluate((el) => el.checked === true) };
  }
  // Whether the first video or sound plays now, once it had the time to
  // start on its own: autoplay waits until the browser has enough of the file
  // (HAVE_ENOUGH_DATA), and one without autoplay, stopped, stays so
  if ('playing' in step) {
    const first = elements.first();
    const state = await waitFor(
      page,
      () =>
        first.evaluate((el) =>
          el instanceof HTMLMediaElement
            ? {
                ready:
                  !el.paused ||
                  !el.autoplay ||
                  el.readyState >= 4 ||
                  el.error !== null ||
                  el.networkState === 3,
                playing: !el.paused && !el.ended,
              }
            : { ready: true, playing: false },
        ),
      (s) => s.ready,
    );
    return { count, playing: state.playing };
  }
  // The CSS animations running on the first element now: only one whose
  // @keyframes the page has ever runs
  if ('animated' in step) {
    const names = await elements.first().evaluate((el) =>
      el
        .getAnimations()
        .filter((a) => a instanceof CSSAnimation && a.playState !== 'finished')
        .map((a) => a.animationName),
    );
    return { count, values: names };
  }
  // Whether the focus is on the first element, and what has it otherwise
  if ('focused' in step) {
    const read = await elements.first().evaluate((el) => {
      const active = document.activeElement;
      if (active === el) return { focused: true, on: null };
      if (!active || active === document.body) return { focused: false, on: null };
      const id = active.id ? `#${active.id}` : '';
      return {
        focused: false,
        on: `<${active.tagName.toLowerCase()}${id ? ` id="${active.id}"` : ''}>`,
      };
    });
    return { count, focused: read.focused, values: [read.on] };
  }
  // The file a picture shows now, out of those srcset or <picture> offer
  if ('shows' in step) {
    const read = () =>
      elements.first().evaluate((el) => (el instanceof HTMLImageElement ? el.currentSrc : ''));
    const src = await waitFor(page, read, (v) => v !== '');
    if (!src) return { count, values: [null] };
    // A picture from another site is no file of this one, whatever its path
    const url = new URL(src);
    return { count, values: [url.origin === ORIGIN ? sitePath(url) : url.href] };
  }
  if ('muted' in step) {
    return { count, muted: await elements.first().evaluate((el) => el.muted === true) };
  }
  if ('visible' in step || 'hidden' in step) {
    const shown = await elements.evaluateAll(
      // However it was hidden: no room, display, visibility or opacity on it
      // or a parent, or moved off the page (a fixed one off the window; the
      // page never scrolls sideways once it fits)
      (els, max) =>
        els.slice(0, max).map((el) => {
          const r = el.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return false;
          let fixed = false;
          for (let a = el; a && !fixed; a = a.parentElement) {
            fixed = getComputedStyle(a).position === 'fixed';
          }
          const { clientWidth, clientHeight } = document.documentElement;
          if (r.right <= 0 || r.left >= clientWidth) return false;
          if (r.bottom <= (fixed ? 0 : -window.scrollY)) return false;
          if (fixed && r.top >= clientHeight) return false;
          return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
        }),
      'visible' in step ? 1 : MAX_ELEMENTS,
    );
    return { count, shown };
  }
  if ('inView' in step) {
    const box = await elements.first().evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    });
    return { count, boxes: [box], windowHeight: await page.evaluate(() => window.innerHeight) };
  }
  // What is on top at the element's middle: '' when the element itself (or
  // something inside it), the one over it as a tag otherwise, null off screen
  if ('onTop' in step) {
    const cover = await elements.first().evaluate((el) => {
      const r = el.getBoundingClientRect();
      const x = r.x + r.width / 2;
      const y = r.y + r.height / 2;
      if (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) return null;
      const hit = document.elementFromPoint(x, y);
      if (!hit || hit === el || el.contains(hit)) return '';
      const id = hit.id ? ` id="${hit.id}"` : '';
      // getAttribute, since an SVG's className isn't a string
      const cls = hit.classList.length ? ` class="${hit.getAttribute('class')}"` : '';
      return `<${hit.tagName.toLowerCase()}${id}${cls}>`;
    });
    return { count, values: [cover] };
  }
  // Each element's box and its closest ancestor's that `in` picks
  if ('against' in step) {
    const pairs = await elements.evaluateAll(
      (els, [within, max]) => {
        const box = (e) => {
          const r = e.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        };
        return els.slice(0, max).map((el) => {
          const parent = el.parentElement && el.parentElement.closest(within);
          return [box(el), parent ? box(parent) : null];
        });
      },
      [step.in, MAX_ELEMENTS],
    );
    return { count, pairs };
  }
  // The first one's parent's content box (inside its padding), then the elements'
  if ('wraps' in step) {
    const boxes = await elements.evaluateAll((els, max) => {
      const parent = els[0].parentElement ?? document.documentElement;
      const p = parent.getBoundingClientRect();
      const s = getComputedStyle(parent);
      const px = (prop) => parseFloat(s.getPropertyValue(prop)) || 0;
      const inLeft = px('border-left-width') + px('padding-left');
      const inRight = px('border-right-width') + px('padding-right');
      const content = {
        x: p.x + inLeft,
        y: p.y,
        width: p.width - inLeft - inRight,
        height: p.height,
      };
      const boxes = els.slice(0, max).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      });
      return [content, ...boxes];
    }, MAX_ELEMENTS);
    return { count, boxes };
  }
  // The elements' box together, then the first one's parent's content box
  // (inside its padding). An element that takes no room (display: none, a
  // hidden skip link) isn't on the page to center, unless none takes any
  if ('centered' in step || 'fills' in step) {
    const boxes = await elements.evaluateAll((all, one) => {
      const takesRoom = all.filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 || r.height > 0;
      });
      const shown = takesRoom.length ? takesRoom : all;
      const els = one ? shown.slice(0, 1) : shown;
      const rects = els.map((el) => el.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left));
      const top = Math.min(...rects.map((r) => r.top));
      const r = {
        x: left,
        y: top,
        width: Math.max(...rects.map((r) => r.right)) - left,
        height: Math.max(...rects.map((r) => r.bottom)) - top,
      };
      const parent = els[0].parentElement ?? document.documentElement;
      const p = parent.getBoundingClientRect();
      const s = getComputedStyle(parent);
      const px = (prop) => parseFloat(s.getPropertyValue(prop)) || 0;
      const inLeft = px('border-left-width') + px('padding-left');
      const inRight = px('border-right-width') + px('padding-right');
      return [
        { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height },
        {
          x: p.x + inLeft,
          y: p.y + window.scrollY,
          width: p.width - inLeft - inRight,
          height: p.height,
        },
      ];
    }, 'fills' in step);
    return { count, boxes };
  }
  const boxes = await elements.evaluateAll(
    (els, max) =>
      els.slice(0, max).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height };
      }),
    'size' in step ? 1 : MAX_ELEMENTS,
  );
  return { count, boxes };
}

// Run in the page: each element's values of the props, as a differs check
// compares them. Its background-color is the background that shows behind it:
// its own and those of its ancestors, from it up to the first that hides what
// is under it (a solid color or a picture), or the white canvas. So a row
// colored on its cells (`tr td`) or a cell colored on its row (`tr`, `thead
// tr`) reads as it looks, and a page colored on <html> is that color behind
// <body>. A see-through layer counts as itself over the ones under it
function differsRows(els, [props, max]) {
  const alpha = (color) => {
    const rgba = /^rgba\(.*,\s*([\d.]+)\)$/.exec(color);
    if (rgba) return Number(rgba[1]);
    const slash = /\/\s*([\d.]+)(%?)\s*\)$/.exec(color);
    if (slash) return Number(slash[1]) / (slash[2] ? 100 : 1);
    return color === 'transparent' ? 0 : 1;
  };
  const shown = (el) => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      const image = style.backgroundImage;
      const color = style.backgroundColor;
      if (image !== 'none') return [...layers, image].join(' over ');
      const a = alpha(color);
      if (a === 0) continue;
      layers.push(color);
      if (a === 1) return layers.join(' over ');
    }
    return [...layers, 'canvas'].join(' over ');
  };
  return els.slice(0, max).map((el) => {
    const style = getComputedStyle(el);
    return props.map((prop) =>
      prop === 'background-color' ? shown(el) : style.getPropertyValue(prop).trim(),
    );
  });
}

// Run in the page: each element's text color against the colors behind it,
// as WCAG's contrast ratio, and whether the background is the darker one. A color the page wrote in any notation (a name,
// hsl(), oklch()) is read back as sRGB through a canvas; the backgrounds of
// the element and its ancestors are laid over the white canvas from the root
// down, and the text over them, so a see-through color counts as it shows.
function contrastRatios(els, max) {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const rgba = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  };
  const over = (top, under) => ({
    r: top.r * top.a + under.r * (1 - top.a),
    g: top.g * top.a + under.g * (1 - top.a),
    b: top.b * top.a + under.b * (1 - top.a),
    a: 1,
  });
  const luminance = ({ r, g, b }) => {
    const lin = (c) => {
      const v = c / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  return els.slice(0, max).map((el) => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      layers.push(rgba(getComputedStyle(node).backgroundColor));
    }
    let background = { r: 255, g: 255, b: 255, a: 1 };
    for (const layer of layers.reverse()) background = over(layer, background);
    const text = over(rgba(getComputedStyle(el).color), background);
    const [light, dark] = [luminance(text), luminance(background)].sort((x, y) => y - x);
    return {
      ratio: Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100,
      darker: luminance(background) < luminance(text),
    };
  });
}

// An action, and the page it may lead to: a link, a form or a script that
// moves to another page is followed to that page's load
async function act(page, step, nav, stepMs, clocked) {
  if ('open' in step) {
    await page.goto(`${ORIGIN}/${step.open}`, { waitUntil: 'load', timeout: stepMs });
    await settle(page, nav, stepMs);
    return { ok: true };
  }
  if ('wait' in step) {
    // A page with a fixed clock gets that time, its timers firing in order
    if (clocked) await page.clock.runFor(step.wait);
    else await letPass(page, nav, step.wait);
    await settle(page, nav, stepMs);
    return { ok: true };
  }
  // At once, whatever scroll-behavior the page asks for, so the checks after
  // it read where things end up
  if ('scroll' in step) {
    await page.evaluate((by) => {
      const top =
        by === 'end' ? document.documentElement.scrollHeight : window.scrollY + Number(by);
      window.scrollTo({ top, behavior: 'instant' });
    }, step.scroll);
    // A frame drawn, unless the page's clock stands still (a fixed clock)
    if (!clocked) {
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done())));
    }
    await settle(page, nav, stepMs);
    return { ok: true };
  }
  // Nothing to take off is the page as the case wants it, not a miss
  if ('remove' in step) {
    await page.locator(`css=${step.remove}`).evaluateAll((all) => all.forEach((el) => el.remove()));
    await settle(page, nav, stepMs);
    return { ok: true };
  }
  const selector =
    step.click ??
    step.hover ??
    step.fill ??
    step.select ??
    step.submit ??
    step.write ??
    step.copy ??
    step.set ??
    step.on;
  if (selector !== undefined) {
    const element = page.locator(`css=${selector}`);
    if ((await element.count()) === 0) return { ok: false };
    const first = element.first();
    if ('click' in step) await first.click({ timeout: stepMs });
    else if ('hover' in step) await first.hover({ timeout: stepMs });
    else if ('fill' in step) await first.fill(step.text, { timeout: stepMs });
    else if ('select' in step) {
      // An option the list lacks is a list that isn't as asked, not a wait
      const has = await first.evaluate(
        (el, option) =>
          el instanceof HTMLSelectElement &&
          [...el.options].some((o) => o.value === option || o.label.trim() === option),
        step.option,
      );
      if (!has) return { ok: false };
      await first.selectOption(step.option, { timeout: stepMs });
    } else if ('submit' in step) {
      await first.evaluate((form) => {
        if (form instanceof HTMLFormElement) form.requestSubmit();
        else form.closest('form')?.requestSubmit();
      });
    } else if ('write' in step) {
      // The new text takes the place of the first one, inside whatever tags
      // the student put round it, and the element's other texts go
      await first.evaluate((el, text) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const texts = [];
        while (walker.nextNode()) {
          if (walker.currentNode.data.trim() !== '') texts.push(walker.currentNode);
        }
        if (texts.length === 0) el.append(text);
        texts.forEach((node, i) => {
          node.data = i === 0 ? text : '';
        });
      }, step.text);
    } else if ('copy' in step) {
      const done = await first.evaluate((el, after) => {
        const place = after === undefined ? el : document.querySelector(after);
        if (!place) return false;
        const copy = el.cloneNode(true);
        for (const one of [copy, ...copy.querySelectorAll('[id]')]) one.removeAttribute('id');
        place.after(copy);
        return true;
      }, step.after);
      if (!done) return { ok: false };
    } else if ('set' in step) {
      await first.evaluate(
        (el, { name, to }) => {
          if (name === 'class') el.classList.add(...to.split(/\s+/).filter(Boolean));
          else el.setAttribute(name, to);
        },
        { name: step.name, to: step.to },
      );
    } else await first.press(step.press, { timeout: stepMs });
  } else {
    await page.keyboard.press(step.press);
  }
  await settle(page, nav, stepMs);
  return { ok: true };
}

// How many turns in a row a page must ask for nothing to count as quiet, and
// how long a page that keeps asking (a fetch on a short interval) is waited for
const QUIET_TURNS = 4;
const QUIET_MS = 1_000;

// How many times a step waits for everything in flight to be answered: a
// script's fetch, the one its answer leads to, and so on
const ANSWER_ROUNDS = 5;

// Waits for the requests in flight now, not for the ones asked meanwhile. When
// answers take longer than a page's interval between two fetches, there is
// always a newer one in flight, and waiting for none at all would never end. A
// page that moves on meanwhile is waited for by its load instead
async function answered(page, nav, until) {
  const asked = [...nav.inflight];
  const waiting = () => asked.some((request) => nav.inflight.has(request));
  while (Date.now() < until && !nav.pending && waiting()) await page.waitForTimeout(20);
}

// One turn of the page's own event loop: what was in line on it has run. Its
// timers may be faked by a case's clock; a message channel isn't
function pageTurn(page) {
  return page.evaluate(
    () =>
      new Promise((done) => {
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = () => {
          port1.close();
          done();
        };
        port2.postMessage(0);
      }),
  );
}

// Waits for the page to ask for nothing for a few turns in a row. Counted in
// the page's turns, not in Node's time: the sandbox has half a CPU, and once it
// has spent its share everything in it stops for up to 100 ms. Node's timer is
// then over as soon as it wakes up, before the page ran the script it has just
// loaded, whose own fetch would go unseen
async function quiet(page, nav, until) {
  let asked = nav.asked;
  let turns = 0;
  while (turns < QUIET_TURNS && Date.now() < until) {
    await page.waitForTimeout(10);
    // A page that moves on in the middle of a turn isn't quiet
    const turned = await pageTurn(page).then(
      () => true,
      () => false,
    );
    const still = turned && !nav.pending && nav.inflight.size === 0 && nav.asked === asked;
    turns = still ? turns + 1 : 0;
    asked = nav.asked;
  }
}

// Lets a wait step's time pass, and the held answers due in it come. An answer
// is held for time waited, not for time on the machine's clock: a slow machine
// can take longer than that over the checks before the wait, which are to see
// the page without it. What the page does with an answer takes no waited time
async function letPass(page, nav, ms) {
  const end = nav.waited + ms;
  while (nav.waited < end) {
    const from = Date.now();
    await page.waitForTimeout(Math.min(20, end - nav.waited));
    nav.waited = Math.min(end, nav.waited + Date.now() - from);
    const due = [...nav.held].filter(([, answer]) => answer.at <= nav.waited);
    for (const [request, answer] of due) {
      nav.held.delete(request);
      nav.inflight.add(request);
      answer.come();
    }
    if (due.length > 0) await quiet(page, nav, Date.now() + QUIET_MS);
  }
}

// Waits until the page has nothing left to load: a navigation the action
// started (it shows up as a request first) and every file or fetch answer its
// scripts asked for, then a moment for what they do with them. All of it is
// served from memory, so it takes milliseconds. A CSS transition the step
// started (a row fading to its :hover color) is then taken to its end, so the
// checks after it read the style the page settles on, not one on the way
async function settle(page, nav, stepMs) {
  const until = Date.now() + stepMs;
  await page.waitForTimeout(30);
  let rounds = 0;
  while (Date.now() < until) {
    if (nav.pending) await page.waitForEvent('load', { timeout: stepMs });
    else if (nav.inflight.size > 0 && rounds < ANSWER_ROUNDS) {
      await answered(page, nav, until);
      rounds += 1;
    } else break;
  }
  await quiet(page, nav, Math.min(until, Date.now() + QUIET_MS));
  // A page just loaded under a fixed clock gets one frame of it: what it
  // starts on load (setTimeout(fn, 0), requestAnimationFrame) runs, as in a
  // browser, and the time moves on by at most FRAME_MS
  if (nav.clocked && nav.loads > nav.framed) {
    nav.framed = nav.loads;
    await page.clock.runFor(FRAME_MS);
  }
  await page.waitForTimeout(30);
  // A page that moves on just now takes its transitions with it: the next
  // step waits for or reads the new page
  await page
    .evaluate(() => {
      for (const animation of document.getAnimations()) {
        if (animation instanceof CSSTransition) animation.finish();
      }
    })
    .catch(() => {});
}

async function runCase(browser, files, testCase, limits) {
  const steps = [];
  const seen = { logs: [], errors: [], dialogs: [], forms: [], requests: [] };
  const answers = testCase.fetch ?? {};
  const clocked = typeof testCase.clock === 'string';
  // `inflight` holds the requests not answered yet, `asked` counts all so far,
  // `loads` the pages loaded, `framed` those given their first frame
  const nav = { pending: false, inflight: new Set(), asked: 0, clocked, loads: 0, framed: 0 };
  // The time the wait steps let pass so far, and the requests whose fixed
  // answer is held until enough of it has: the other steps don't wait for them
  nav.waited = 0;
  nav.held = new Map();
  const hold = (request, delay) =>
    new Promise((come) => nav.held.set(request, { at: nav.waited + delay, come }));
  let crashed = false;
  let onCrash;
  const crash = new Promise((_, reject) => {
    onCrash = () => {
      crashed = true;
      reject(new PageCrash());
    };
  });
  crash.catch(() => {});
  // A step ends at once when its page runs out of memory
  const guarded = (work) => within(Promise.race([work, crash]), limits.stepMs);
  const context = await browser.newContext({
    viewport: { width: testCase.width, height: limits.height },
    serviceWorkers: 'block',
    // One language and time zone, so a date reads the same on every host
    locale: 'en-US',
    timezoneId: 'UTC',
    // As the visitor's system asks: dark mode, less movement
    colorScheme: testCase.colorScheme ?? 'light',
    reducedMotion: testCase.reducedMotion ? 'reduce' : 'no-preference',
    // What localStorage holds for a visitor who comes back
    storageState: {
      cookies: [],
      origins: testCase.storage
        ? [
            {
              origin: ORIGIN,
              localStorage: Object.entries(testCase.storage).map(([name, value]) => ({
                name,
                value,
              })),
            },
          ]
        : [],
    },
  });
  try {
    await serve(context, files, answers, limits.practiceApi, hold);
    // A fixed date and time the page sees, standing still until a wait moves it
    if (clocked) {
      // Written without a zone, as the page's own time (UTC)
      const at = new Date(
        /[zZ]|[+-]\d\d:\d\d$/.test(testCase.clock) ? testCase.clock : `${testCase.clock}Z`,
      );
      await context.clock.install({ time: new Date(at.getTime() - 1000) });
      await context.clock.pauseAt(at);
    }
    await context.addInitScript(consoleAsPreview, CONSOLE_LIMIT);
    await context.exposeFunction('__cyberstarsFormSent', (fields) => {
      if (Array.isArray(fields)) seen.forms.push(fields.map(([k, v]) => [String(k), String(v)]));
    });
    await context.addInitScript(formsAsPreview);
    const page = await context.newPage();
    page.on('console', (message) => {
      const text = message.text();
      // The browser's own line for an outside address whose answer is an
      // error, or none at all: the page's script handles those, and the
      // preview's console never shows them (CYB-115). A file the site
      // hasn't, a picture or a script at a wrong path, still counts
      if (
        message.type() === 'error' &&
        text.startsWith('Failed to load resource:') &&
        !message.location().url.startsWith(`${ORIGIN}/`)
      ) {
        return;
      }
      if (message.type() === 'error') seen.errors.push(text);
      else seen.logs.push(text);
    });
    page.on('pageerror', (error) => seen.errors.push(error.message));
    // A message box is noted and closed, as a visitor would
    page.on('dialog', (dialog) => {
      seen.dialogs.push(dialog.message());
      dialog.dismiss().catch(() => {});
    });
    page.on('crash', onCrash);
    outOfMemory.listener = onCrash;
    page.on('request', (request) => {
      // What the page's scripts asked for, for a requested check
      const url = caseAddress(request.url(), limits.practiceApi);
      if (['fetch', 'xhr'].includes(request.resourceType())) {
        seen.requests.push({ method: request.method(), url, body: request.postData() ?? null });
      }
      // The steps don't wait for a fixed answer that is held
      if (fixedAnswer(answers, request.method(), url)?.delay > 0) return;
      nav.inflight.add(request);
      nav.asked += 1;
      if (request.isNavigationRequest() && request.frame() === page.mainFrame()) nav.pending = true;
    });
    const done = (request) => {
      nav.held.delete(request);
      nav.inflight.delete(request);
    };
    page.on('requestfinished', done);
    page.on('requestfailed', done);
    page.on('load', () => {
      nav.pending = false;
      nav.loads += 1;
    });
    try {
      await guarded(
        page
          .goto(`${ORIGIN}/${testCase.page}`, { waitUntil: 'load', timeout: limits.stepMs })
          .then(() => settle(page, nav, limits.stepMs)),
      );
      for (const step of testCase.steps) {
        const isAction = limits.actions.some((key) => key in step);
        steps.push(
          await guarded(
            isAction
              ? act(page, step, nav, limits.stepMs, clocked)
              : observe(page, step, seen, files),
          ),
        );
      }
    } catch (err) {
      if (crashed || /crash/i.test(String(err && err.message))) return { steps, crashed: true };
      if (err instanceof StepTimeout || (err && err.name === 'TimeoutError')) {
        return { steps, timedOut: true };
      }
      throw err;
    }
    return crashed ? { steps, crashed: true } : { steps };
  } finally {
    outOfMemory.listener = null;
    // A page stuck in a loop may never close; the run ends after it anyway
    await within(context.close(), 2000).catch(() => {});
  }
}

// The browser is started as a server, so its stderr is ours to read, and
// driven over a connection to it
async function launch(args) {
  try {
    // The headless shell (the image's) or, where an OS has none, the full
    // browser in its headless mode
    return await chromium.launchServer({ args });
  } catch {
    return await chromium.launchServer({ args, channel: 'chromium' });
  }
}

async function main() {
  const payload = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  // The container is the sandbox: Chromium's own needs privileges it hasn't
  const args = ['--no-sandbox', `--js-flags=--max-old-space-size=${payload.heapMb}`];
  let server;
  let browser;
  try {
    server = await launch(args);
    readline.createInterface({ input: server.process().stderr }).on('line', (line) => {
      if (outOfMemory.listener && line.includes('V8 javascript OOM')) outOfMemory.listener();
    });
    browser = await chromium.connect(server.wsEndpoint());
  } catch (err) {
    if (server) await within(server.close(), 2000).catch(() => {});
    print({ launchError: String(err && err.message) });
    return;
  }
  print({ ready: true });
  for (const testCase of payload.cases) {
    const files = { ...payload.files, ...(testCase.files ?? {}) };
    print(await runCase(browser, files, testCase, payload));
    if ((await reply()) !== 'next') break;
  }
  await within(browser.close(), 2000).catch(() => {});
  await within(server.close(), 2000).catch(() => {});
}

main().then(
  () => process.exit(0),
  (err) => {
    process.stderr.write(`${err && err.stack ? err.stack : err}\n`);
    process.exit(1);
  },
);
