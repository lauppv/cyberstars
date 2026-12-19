// The one picture of The Little Book of Semaphores (#830), the dining
// philosophers' table, is an EPS file drawn by xfig, which a browser can't
// show. This reads the few PostScript words xfig wrote it with (ellipses,
// lines, grey fills and numbers in Helvetica Bold) and draws the same
// picture as SVG, at the size the book asks for. Any other word stops it,
// so a picture it can't read is never drawn wrong.

// Where xfig puts the drawing on the page: its bounding box, then the
// translation and scale its prologue sets, in fig units (1200 a inch)
const BOX = /%%BoundingBox: 0 0 (\d+) (\d+)/;
const PLACE = /^(-?[\d.]+) (-?[\d.]+) translate\n1 -1 scale$/m;
const SCALE = /^ *([\d.]+) [\d.]+ sc$/m;

const round = (n: number) => Number(n.toFixed(3)).toString();
const grey = (shade: number) => {
  const level = Math.round(255 * shade);
  return `rgb(${level},${level},${level})`;
};

export function epsToSvg(eps: string, height: number): string {
  const box = BOX.exec(eps);
  const place = PLACE.exec(eps);
  const scale = SCALE.exec(eps);
  if (!box || !place || !scale) throw new Error('an EPS file not drawn by xfig');
  const [width, tall] = [Number(box[1]), Number(box[2])];
  const k = Number(scale[1]);
  // PostScript's y goes up from the bottom; after xfig's flip a fig unit y
  // lands at tall - (ty - k * y) from the top
  const dx = Number(place[1]);
  const dy = tall - Number(place[2]);
  const body = eps.slice(scale.index + scale[0].length, eps.lastIndexOf('$F2psEnd'));
  const tokens = body
    .split('\n')
    .map((line) => line.replace(/%.*/, ''))
    .join(' ')
    .match(/\([^)]*\)|\S+/g)!;

  const shapes: string[] = [];
  const stack: (number | string)[] = [];
  let lineWidth = 0;
  let join = 0;
  let font = '';
  let size = 0;
  let point: [number, number] = [0, 0];
  let path: [number, number][] = [];
  let ellipse: number[] | undefined;
  let shade = 1;
  let fill: string | undefined;
  let stroke = false;
  // A shape is drawn once both its fill and its line are known: xfig
  // fills, then strokes, the same path
  const draw = () => {
    if (!fill && !stroke) return;
    const paint = [
      `fill="${fill ?? 'none'}"`,
      fill ? 'fill-rule="evenodd"' : '',
      stroke ? `stroke="#000" stroke-width="${round(lineWidth)}"` : '',
      join === 2 && !ellipse ? 'stroke-linejoin="bevel"' : '',
    ]
      .filter(Boolean)
      .join(' ');
    if (ellipse) {
      const [x, y, rx, ry] = ellipse;
      shapes.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint}/>`);
    } else {
      const d = path.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
      shapes.push(`<path d="${d}" ${paint}/>`);
    }
    fill = undefined;
    stroke = false;
  };
  const pop = () => {
    const value = stack.pop();
    if (typeof value !== 'number') throw new Error('an EPS word without its number');
    return value;
  };

  for (const token of tokens) {
    if (/^-?[\d.]+$/.test(token)) {
      stack.push(Number(token));
      continue;
    }
    if (token.startsWith('(') || token.startsWith('/')) {
      stack.push(token);
      continue;
    }
    switch (token) {
      case 'slw':
        lineWidth = pop();
        break;
      case 'slj':
        join = pop();
        break;
      case 'n':
        draw();
        path = [];
        ellipse = undefined;
        break;
      case 'DrawEllipse': {
        const [, , ry, rx, y, x] = [pop(), pop(), pop(), pop(), pop(), pop()];
        ellipse = [x, y, rx, ry];
        break;
      }
      case 'm': {
        // A new path: xfig writes `x y m` before a word with no `n` before
        // it, so the shape still waiting is drawn first and never gets the
        // word's place as one more corner
        draw();
        const y = pop();
        const x = pop();
        point = [x, y];
        path = [point];
        ellipse = undefined;
        break;
      }
      case 'l': {
        const y = pop();
        const x = pop();
        point = [x, y];
        path.push(point);
        break;
      }
      case 'gs':
        shade = 1;
        break;
      case 'gr':
        break;
      case 'col0':
        shade = 0;
        break;
      case 'col7':
        shade = 1;
        break;
      case 'shd':
        shade *= pop();
        break;
      case 'ef':
        fill = grey(shade);
        break;
      case 's':
        stroke = true;
        break;
      case 'sc':
        // Only the flip back before a word is written
        if (pop() !== -1 || pop() !== 1) throw new Error('an EPS scale other than the flip');
        break;
      case 'ff':
        font = String(stack.pop()).slice(1);
        break;
      case 'scf':
        size = pop();
        break;
      case 'sf':
        break;
      case 'sh': {
        draw();
        const text = String(stack.pop()).slice(1, -1);
        if (font !== 'Helvetica-Bold') throw new Error(`an EPS font not known: ${font}`);
        shapes.push(
          `<text x="${point[0]}" y="${point[1]}" font-size="${round(size)}" fill="${grey(shade)}">${text}</text>`,
        );
        path = [];
        ellipse = undefined;
        break;
      }
      case 'cp':
        path.push(path[0]);
        break;
      default:
        throw new Error(`an EPS word not known: ${token}`);
    }
  }
  draw();
  if (stack.length) throw new Error('numbers left over in the EPS file');

  const scaled = Math.round((height * width) / tall);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${tall}" width="${scaled}" height="${height}">
<g transform="matrix(${k} 0 0 ${k} ${round(dx)} ${round(dy)})" font-family="Helvetica, Arial, sans-serif" font-weight="bold">
${shapes.join('\n')}
</g>
</svg>
`;
}
