# Transform

The `transform` CSS property allows you to rotate, scale, skew, or move an element without removing it from its position in the [document flow](the-position-property.md#document-flow). Transforms can be great for animation.

## Basic Usage

The `transform` property accepts a *transform function* as an indicator of the desired behavior, and the transform function then accepts its own value in parentheses. An example will make this more clear. Here the `rotate()` transform function is applied:

```css
transform: rotate(30deg);
```

*The element is rotated 30 degrees clockwise.*

Different transform functions may accept different units for their values. So while the `rotate()` function accepts `deg` units (degrees), the `scale()` function accepts a unitless number, where `1` is equal to 100% of the original scale:

```css
transform: scale(2);
```

*The element grows to twice its original size.*

## Common Transform Functions

Some of the most common transform fuctions include:

**`translateX()`:**\
Moves the element horizontally. Accepts any size unit (px, rem, em, etcetera).

**`translateY()`:**\
Moves the element vertically. Accepts any size unit (px, rem, em, etcetera).

**`translate()`:**\
Shorthand for `translateX` and `translateY`. Requires two comma-separated values: X value, then Y value. Accepts any size unit (px, rem, em, etcetera).

**`scale()`:**\
Makes the element larger or smaller. Accepts a unitless number, where `1` is equal to 100% of the original size.

**`rotate()`:**\
Rotates (turns) the element. Accepts `deg` units, which represent degrees of angle.

**`skewX()`:**\
Distorts the element on the horizontal plane. Accepts `deg` units, which represent degrees of angle.

**`skewY()`:**\
Distorts the element on the vertical plane. Accepts `deg` units, which represent degrees of angle.

**`skew()`:**\
Shorthand for `skewX` and `skewY`. Requires two comma-separated values: X value, then Y value. Accepts `deg` units, which represent degrees of angle.

### Example Usage

```demo
{
  "html": "<h2>No Transform</h2>\n\n<figure>\n\t<div>No Transform</div>\n</figure>\n\n<h2>translateX()</h2>\n\n<figure>\n\t<div class=\"translatex\">translateX()</div>\n</figure>\n\n<h2>translateY()</h2>\n\n<figure>\n\t<div class=\"translatey\">translateY()</div>\n</figure>\n\n<h2>translate()</h2>\n\n<figure>\n\t<div class=\"translate\">translate()</div>\n</figure>\n\n<h2>Scale()</h2>\n\n<figure>\n\t<div class=\"scale\">scale()</div>\n</figure>\n\n<h2>rotate()</h2>\n\n<figure>\n\t<div class=\"rotate\">rotate()</div>\n</figure>\n\n<h2>skewX()</h2>\n\n<figure>\n\t<div class=\"skewx\">skewX()</div>\n</figure>\n\n<h2>skewY()</h2>\n\n<figure>\n\t<div class=\"skewy\">skewY()</div>\n</figure>\n\n<h2>skew()</h2>\n\n<figure>\n\t<div class=\"skew\">skew()</div>\n</figure>",
  "css": "div {\n\tbackground-color: lightsalmon;\n\theight: 5rem;\n\tpadding: .25rem;\n\twidth: 5rem;\n}\n\nfigure {\n\tbackground-color: ghostwhite;\n\tmargin: 2rem 0;\n\tpadding: 1rem;\n}\n\n.translatex {\n\ttransform: translateX(2rem);\n}\n\n.translatey {\n\ttransform: translateY(2rem);\n}\n\n.translate {\n\ttransform: translate(2rem,1rem);\n}\n\n.scale {\n\ttransform: scale(.5);\n}\n\n.rotate {\n\ttransform: rotate(45deg);\n}\n\n.skewx {\n\ttransform: skewX(15deg);\n}\n\n.skewy {\n\ttransform: skewY(20deg);\n}\n\n.skew {\n\ttransform: skew(15deg,20deg);\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the demo above, can you make the `translateX()` example move left instead of right? Can you turn the text of the `rotate()` example upside down?
