import { describe, expect, it } from 'vitest';
import { parseValue, readStructTree, type StructElement } from './pdf-structure.js';

// A PDF's objects, as a file writes them; the reader reads nothing else
const pdf = (objects: string[]) =>
  Buffer.from(
    `%PDF-1.7\n${objects.map((body, i) => `${i + 1} 0 obj\n${body}\nendobj\n`).join('')}trailer\n<< /Root 1 0 R >>\n%%EOF\n`,
    'latin1',
  );

const role = (element: StructElement) => element.role;

describe('parseValue', () => {
  it('reads numbers, names, booleans and null', () => {
    expect(parseValue('  12 ', 0).value).toBe(12);
    expect(parseValue('-1.5', 0).value).toBe(-1.5);
    expect(parseValue('.5', 0).value).toBe(0.5);
    expect(parseValue('/BOOK#20Prompt', 0).value).toEqual({ name: 'BOOK Prompt' });
    expect(parseValue('true', 0).value).toBe(true);
    expect(parseValue('false', 0).value).toBe(false);
    expect(parseValue('null', 0).value).toBe(null);
  });

  it('reads a reference, and a number that only looks like one', () => {
    expect(parseValue('12 0 R', 0).value).toEqual({ ref: 12 });
    expect(parseValue('12 0 Rx', 0).value).toBe(12);
    expect(parseValue('[1 2 3]', 0).value).toEqual([1, 2, 3]);
  });

  it('reads strings with their escapes', () => {
    expect(parseValue('(a \\(b\\) (c) \\n\\101\\\\)', 0).value).toBe('a (b) (c) \nA\\');
    expect(parseValue('(one\\\ntwo)', 0).value).toBe('onetwo');
    expect(parseValue('(one\\\r\ntwo)', 0).value).toBe('onetwo');
    expect(parseValue('(\\r\\t\\b\\f\\x)', 0).value).toBe('\r\t\b\fx');
    expect(parseValue('<4142 43>', 0).value).toBe('ABC');
    expect(parseValue('<414>', 0).value).toBe('A@');
  });

  it('reads a text string in UTF-16 after its byte order mark', () => {
    expect(parseValue('<FEFF00AD>', 0).value).toBe('\u00ad');
    expect(parseValue('(\xfe\xff\x00h\x00\xe9)', 0).value).toBe('hé');
  });

  it('reads dictionaries and arrays inside each other, past comments', () => {
    const { value, end } = parseValue(
      '<< /K [1 << /Type /MCR /MCID 2 >>] % a comment\n /S /P >> rest',
      0,
    );
    expect(value).toEqual({ K: [1, { Type: { name: 'MCR' }, MCID: 2 }], S: { name: 'P' } });
    expect(end).toBe('<< /K [1 << /Type /MCR /MCID 2 >>] % a comment\n /S /P >>'.length);
  });

  it('refuses what is no value', () => {
    expect(() => parseValue('', 0)).toThrow('the file ends');
    expect(() => parseValue('(open', 0)).toThrow('never ends');
    expect(() => parseValue('<41', 0)).toThrow('never ends');
    expect(() => parseValue('<< 1 2 >>', 0)).toThrow('is not a name');
    expect(() => parseValue('word', 0)).toThrow('is no value');
    expect(() => parseValue(')', 0)).toThrow('no value');
  });
});

describe('readStructTree', () => {
  it('reads the elements with their roles, contents, links and attributes', () => {
    const root = readStructTree(
      pdf([
        '<< /Type /Catalog /StructTreeRoot 2 0 R >>',
        '<< /Type /StructTreeRoot /K 3 0 R >>',
        '<< /Type /StructElem /S /Document /K [4 0 R 5 0 R] >>',
        '<< /Type /StructElem /S /BOOK#20Text#20Body /Pg 7 0 R /K [0 << /Type /MCR /Pg 8 0 R /MCID 3 >> 6 0 R] /A << /O /Layout >> >>',
        '<< /Type /StructElem /S /Figure /Alt (A tree) /A [9 0 R] /K << /Type /OBJR /Obj 10 0 R >> >>',
        '<< /Type /StructElem /S /Span /ActualText <FEFF00AD> >>',
        '<< /Type /Page >>',
        '<< /Type /Page >>',
        '<< /O /Table /ColSpan 2 >>',
        '<< /Type /Annot >>',
      ]),
    );
    expect(root.role).toBe('StructTreeRoot');
    const [document] = root.kids as StructElement[];
    expect(document.role).toBe('Document');
    const [body, figure] = document.kids as StructElement[];
    expect(role(body)).toBe('BOOK Text Body');
    expect(body.attributes).toEqual([{ O: { name: 'Layout' } }]);
    expect(body.kids.slice(0, 2)).toEqual([
      { kind: 'content', page: 7, mcid: 0 },
      { kind: 'content', page: 8, mcid: 3 },
    ]);
    expect(body.kids[2]).toMatchObject({
      kind: 'element',
      ref: 6,
      role: 'Span',
      actualText: '\u00ad',
      kids: [],
    });
    expect(figure).toMatchObject({ alt: 'A tree', attributes: [{ ColSpan: 2 }] });
    expect(figure.kids).toEqual([{ kind: 'object', ref: 10 }]);
  });

  it('refuses a file it cannot read whole', () => {
    expect(() => readStructTree(pdf(['<< /Type /ObjStm >>']))).toThrow('packs objects');
    expect(() => readStructTree(pdf(['<< /Type /Catalog >>']))).toThrow('0 structure trees');
    const twice = Buffer.concat([
      pdf(['<< /Type /StructTreeRoot /K [] >>']),
      Buffer.from('1 0 obj\n<< >>\nendobj\n'),
    ]);
    expect(() => readStructTree(twice)).toThrow('written twice');
  });

  it('refuses a tree it does not understand', () => {
    const tree =
      (...elements: string[]) =>
      () =>
        readStructTree(pdf(['<< /Type /StructTreeRoot /K 2 0 R >>', ...elements]));
    expect(tree('<< /S /P /K 0 >>')).toThrow('names no page');
    expect(tree('<< /S /P /K 9 0 R >>')).toThrow('not in the file');
    expect(tree('<< /S /P /K 3 0 R >>', '[1]')).toThrow('no dictionary');
    expect(tree('<< /S /P /K /Name >>')).toThrow('of no kind');
    expect(tree('<< /S /P /K << /Type /MCR >> >>')).toThrow('without its page or id');
    expect(tree('<< /S /P /K << /Type /OBJR >> >>')).toThrow('without its object');
    expect(tree('<< /S /P /K << /S /Span >> >>')).toThrow('without its role');
    expect(tree('<< /S /P /K [3 0 R 3 0 R] >>', '<< /S /Span >>')).toThrow('in the tree twice');
  });
});
