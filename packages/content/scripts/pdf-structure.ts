// Reads the structure tree of a tagged PDF: the headings, paragraphs,
// lists, tables and figures its maker marked, each with its role as the
// maker named it (LibreOffice names a paragraph by its style, "BOOK
// Prompt"), not mapped to the standard roles, and the marked content of the
// pages each one holds. A paragraph or a table that crosses a page is one
// element here, which a page's own view of the tree can't tell.
//
// It reads the objects as the file writes them, so it takes a PDF whose
// structure objects are plain, not packed in compressed object streams, as
// LibreOffice writes them; it refuses any other.

export interface StructContent {
  kind: 'content';
  // The page's object number, and the marked content's id on that page
  page: number;
  mcid: number;
}

export interface StructObject {
  kind: 'object';
  // An annotation (a link's) the element holds
  ref: number;
}

export interface StructElement {
  kind: 'element';
  ref: number;
  role: string;
  // What the element stands for, as text: /ActualText (a soft hyphen's is
  // U+00AD) and /Alt (a figure's words)
  actualText?: string;
  alt?: string;
  // Its /A attributes, each a dictionary of names and values
  attributes: Record<string, PdfValue>[];
  kids: StructKid[];
}

export type StructKid = StructElement | StructContent | StructObject;

export interface PdfRef {
  ref: number;
}
export interface PdfName {
  name: string;
}
export type PdfValue =
  | number
  | boolean
  | null
  | string
  | PdfName
  | PdfRef
  | PdfValue[]
  | { [key: string]: PdfValue };

const isRef = (value: unknown): value is PdfRef =>
  typeof value === 'object' && value !== null && 'ref' in value;
const isName = (value: unknown): value is PdfName =>
  typeof value === 'object' && value !== null && 'name' in value;
const isDict = (value: unknown): value is Record<string, PdfValue> =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  !isRef(value) &&
  !isName(value);

const WHITE = /[\0\t\n\f\r ]/;
const DELIMITER = /[()<>[\]{}/%]/;

// A text string: UTF-16BE after its byte order mark, else one byte a letter
function textOf(bytes: string): string {
  if (bytes.startsWith('\xfe\xff')) {
    return Buffer.from(bytes.slice(2), 'latin1').swap16().toString('utf16le');
  }
  return bytes;
}

// One value of the file at `at`, and where it ends
export function parseValue(text: string, start: number): { value: PdfValue; end: number } {
  let at = start;
  const skip = () => {
    for (;;) {
      while (at < text.length && WHITE.test(text[at])) at++;
      if (text[at] !== '%') return;
      while (at < text.length && text[at] !== '\n' && text[at] !== '\r') at++;
    }
  };
  const word = () => {
    const from = at;
    while (at < text.length && !WHITE.test(text[at]) && !DELIMITER.test(text[at])) at++;
    return text.slice(from, at);
  };
  const value = (): PdfValue => {
    skip();
    const c = text[at];
    if (c === undefined) throw new Error(`the file ends at ${start} in a value`);
    if (c === '<' && text[at + 1] === '<') {
      at += 2;
      const dict: Record<string, PdfValue> = {};
      for (;;) {
        skip();
        if (text[at] === '>' && text[at + 1] === '>') {
          at += 2;
          return dict;
        }
        const key = value();
        if (!isName(key)) throw new Error(`a dictionary's key at ${at} is not a name`);
        dict[key.name] = value();
      }
    }
    if (c === '[') {
      at++;
      const array: PdfValue[] = [];
      for (;;) {
        skip();
        if (text[at] === ']') {
          at++;
          return array;
        }
        array.push(value());
      }
    }
    if (c === '/') {
      at++;
      return {
        name: word().replace(/#([0-9A-Fa-f]{2})/g, (_m, hex: string) =>
          String.fromCharCode(parseInt(hex, 16)),
        ),
      };
    }
    if (c === '(') {
      at++;
      let depth = 1;
      let out = '';
      for (;;) {
        const ch = text[at++];
        if (ch === undefined) throw new Error(`a string at ${start} never ends`);
        if (ch === '\\') {
          const next = text[at++];
          const escapes: Record<string, string> = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' };
          if (next in escapes) out += escapes[next];
          else if (/[0-7]/.test(next)) {
            let octal = next;
            while (octal.length < 3 && /[0-7]/.test(text[at])) octal += text[at++];
            out += String.fromCharCode(parseInt(octal, 8) & 0xff);
          } else if (next === '\r') {
            if (text[at] === '\n') at++;
          } else if (next !== '\n') out += next;
          continue;
        }
        if (ch === '(') depth++;
        if (ch === ')' && --depth === 0) return textOf(out);
        out += ch;
      }
    }
    if (c === '<') {
      const close = text.indexOf('>', at);
      if (close === -1) throw new Error(`a hex string at ${at} never ends`);
      const hex = text.slice(at + 1, close).replace(/\s/g, '');
      at = close + 1;
      return textOf(Buffer.from(hex.length % 2 ? `${hex}0` : hex, 'hex').toString('latin1'));
    }
    const token = word();
    if (token === '') throw new Error(`no value at ${at}: "${text.slice(at, at + 20)}"`);
    if (token === 'true' || token === 'false') return token === 'true';
    if (token === 'null') return null;
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(token)) throw new Error(`"${token}" at ${at} is no value`);
    // `n g R` is a reference to object n
    const after = at;
    if (/^\d+$/.test(token)) {
      const ref = /^[\0\t\n\f\r ]+(\d+)[\0\t\n\f\r ]+R(?![^\0\t\n\f\r ()<>[\]{}/%])/.exec(
        text.slice(at, at + 32),
      );
      if (ref) {
        at = after + ref[0].length;
        return { ref: Number(token) };
      }
    }
    return Number(token);
  };
  const result = value();
  return { value: result, end: at };
}

// Each object's number and where its value starts
function indexObjects(text: string): Map<number, number> {
  const objects = new Map<number, number>();
  const found = /(?:^|[\0\t\n\f\r ])(\d+)[\0\t\n\f\r ]+\d+[\0\t\n\f\r ]+obj\b/g;
  for (let match = found.exec(text); match; match = found.exec(text)) {
    const number = Number(match[1]);
    if (objects.has(number)) throw new Error(`object ${number} is written twice: an updated file`);
    objects.set(number, match.index + match[0].length);
  }
  return objects;
}

// The structure tree's root element: its kids are the document's
export function readStructTree(pdf: Buffer): StructElement {
  const text = pdf.toString('latin1');
  if (/\/Type[\0\t\n\f\r ]*\/ObjStm\b/.test(text)) {
    throw new Error('the PDF packs objects in streams, which this reader does not read');
  }
  const objects = indexObjects(text);
  const cache = new Map<number, PdfValue>();
  const object = (number: number): PdfValue => {
    if (!cache.has(number)) {
      const at = objects.get(number);
      if (at === undefined) throw new Error(`object ${number} is not in the file`);
      cache.set(number, parseValue(text, at).value);
    }
    return cache.get(number)!;
  };
  const resolve = (value: PdfValue): PdfValue => (isRef(value) ? object(value.ref) : value);

  const roots = [...objects.keys()].filter((number) => {
    const at = objects.get(number)!;
    return /^[\0\t\n\f\r ]*<<[\0\t\n\f\r ]*\/Type[\0\t\n\f\r ]*\/StructTreeRoot\b/.test(
      text.slice(at, at + 64),
    );
  });
  if (roots.length !== 1) throw new Error(`the PDF has ${roots.length} structure trees, not one`);

  const seen = new Set<number>();
  const element = (ref: number, role: string, dict: Record<string, PdfValue>): StructElement => {
    if (seen.has(ref)) throw new Error(`element ${ref} is in the tree twice`);
    seen.add(ref);
    const page = isRef(dict.Pg) ? dict.Pg.ref : undefined;
    const attributes = (Array.isArray(dict.A) ? dict.A : dict.A === undefined ? [] : [dict.A])
      .map(resolve)
      .filter(isDict);
    const out: StructElement = { kind: 'element', ref, role, attributes, kids: [] };
    if (typeof dict.ActualText === 'string') out.actualText = dict.ActualText;
    if (typeof dict.Alt === 'string') out.alt = dict.Alt;
    const kids = dict.K === undefined ? [] : Array.isArray(dict.K) ? dict.K : [dict.K];
    for (const kid of kids) {
      if (typeof kid === 'number') {
        if (page === undefined) throw new Error(`element ${ref} holds content but names no page`);
        out.kids.push({ kind: 'content', page, mcid: kid });
      } else if (isRef(kid)) {
        const child = object(kid.ref);
        if (!isDict(child))
          throw new Error(`element ${ref} holds object ${kid.ref}, no dictionary`);
        out.kids.push(kidOf(kid.ref, child, page));
      } else if (isDict(kid)) {
        out.kids.push(kidOf(undefined, kid, page));
      } else {
        throw new Error(`element ${ref} holds a kid of no kind it knows`);
      }
    }
    return out;
  };
  const kidOf = (
    ref: number | undefined,
    dict: Record<string, PdfValue>,
    page: number | undefined,
  ): StructKid => {
    const type = isName(dict.Type) ? dict.Type.name : 'StructElem';
    if (type === 'MCR') {
      const on = isRef(dict.Pg) ? dict.Pg.ref : page;
      if (on === undefined || typeof dict.MCID !== 'number') {
        throw new Error('a marked content reference without its page or id');
      }
      return { kind: 'content', page: on, mcid: dict.MCID };
    }
    if (type === 'OBJR') {
      if (!isRef(dict.Obj)) throw new Error('an object reference without its object');
      return { kind: 'object', ref: dict.Obj.ref };
    }
    if (ref === undefined || !isName(dict.S)) throw new Error('an element without its role');
    return element(ref, dict.S.name, dict);
  };

  const root = object(roots[0]) as Record<string, PdfValue>;
  return element(roots[0], 'StructTreeRoot', { K: root.K });
}
