# The Box Model

The Box Model describes how block elements are **sized** and **spaced** using CSS. The primary properties involved in determining the box model for an element are presented here.

## Width & Height

By default, a block element is as wide as the container and as tall as the content it contains. Let's look at an example div that contains some text. (We'll give it a background color to make it easier to see the box.)

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n}",
  "tab": "css"
}
```

We can apply a set width and/or height to change the size however we want:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\theight: 20rem;\n\twidth: 80%;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try changing the values for the `width` and `height` properties.

However, we need to be careful about setting a height because if there is too much content, it will grow outside of the container:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\theight: 4rem;\n\twidth: 80%;\n}",
  "tab": "css"
}
```

So, in general, it's good to let height take care of itself in most cases.

> Using a set height can cause problems if the text needs more lines than the height provides, so it is safest to leave the height to be automatically determined.

### max-width/height & min-width/height

These related properties allow you to set a maximum width or height up to which an element may expand, or a minimum width or height down to which an element may shrink. These properties can be combined to work together:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tmax-width: 250px;\n\tmin-width: 200px;\n\twidth: 40%;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> Try resizing the demo preview window by grabbing the bottom right corner and dragging. Notice how element grows, but only up to 250px, and it shrinks, but only down to 200px.

## Padding

Padding defines space *within* an element, between the edge of the box and the content the element contains. The simple **padding** property is shorthand for **padding-top, padding-right, padding-bottom, padding-left.** (Notice that the properties in the shorthand are ordered clockwise, starting at the top.)

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tpadding: 1rem 2rem 10px 20px;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the demo above, try changing the values for `padding` on different sides of the element. Notice how the content is pushed away from the edges of the box.

There are also further condensed versions of the shorthand:

- **Three values:** top, left & right together, bottom.
- **Two values:** top & bottom together, left & right together.
- **One value:** all sides.

```css
.top-leftright-bottom {
	padding: 1rem 2rem 10px;
}

.topbottom-leftright {
	padding: 1rem 2rem;
}

.topbottomleftright {
	padding: 3rem;
}
```

You can, of course, use the non-shorthand properties for individual sides:

```css
.one-side-only {
	padding-left: 3rem;
}
```

Notice that the padding is *added* to the existing dimensions of the box, unless the box already fills its container (as in a full-width box), in which case it pushes the content in to make room for the padding.

## Margin

Margin defines space *around* an element, between the element and its neighbors. As with padding, The simple **margin** property is shorthand for **margin-top, margin-right, margin-bottom, margin-left.** We'll need two divs for our demonstration.

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>\n\n<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tmargin: 1rem 2rem 10px 20px;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the demo above, try changing the values for `margin` on the various sides. Note how the boxes are spaced away from each other and from the edges of the preview window in response.

Notice that the divs are pushed away from each other and from the edges of the container (the body) by the amounts specified in the margin. Where there is room (like the vertical direction here), the margin is added to the space the box already uses. However, where there is no room (as in the horizontal direction, here constrained by the body), the margin pushes into the space the box uses.

All the same shorthand rules apply as with padding. The properties in the shorthand are ordered clockwise, starting at the top. The same three, two, and single value versions are available, and the same single-side properties are available.

```css
.top-leftright-bottom {
	margin: 1rem 2rem 10px;
}

.topbottom-leftright {
	margin: 1rem 2rem;
}

.topbottomleftright {
	margin: 3rem;
}

.one-side-only {
	margin-left: 3rem;
}
```

### Horizontal Centering with Margin

A handy feature of **margin** is that it allows horizontal centering of an element using the *auto* value, which simply takes up the available space. For example:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tmargin: 0 auto; /*0 top and bottom, auto left and right*/\n\twidth: 50%;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the demo above, try resizing the preview window by grabbing the bottom-right corner and dragging. Notice how the element always stays horizontally centered.

## Border

Border, no surprise, used to add a stroke to the outer edge of an element. It consists of three relevant properties:

- **border-width:** which uses a sizing value to set the thickness of the stroke. Required for the border to work.
- **border-style:** defines the look of the border. Some common values are: *dotted, dashed, solid,* and *double.* Required for the border to work.
- **border-color:** defines the color of the border. Optional. If no color is defined, the border will match the color of the text.

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment.\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder-color: green;\n\tborder-style: solid;\n\tborder-width: 2px;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the demo above, try playing around with the different `border` values. See what happens when you change the color or the width. For the style, try out values such as `dotted` or `dashed`.

Border is applied outside of padding:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment.\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder-color: green;\n\tborder-style: solid;\n\tborder-width: 2px;\n\tpadding: 2rem;\n}",
  "tab": "css"
}
```

There is also a **shorthand** property for border (just **border**). The order of values is strict (and space-separated): *border-width border-style border-color(optional)*.

```css
.example-div-border-shorthand {
	border: 2px solid green;
}
```

There are also **single-side** versions of all border properties, including the shorthand:

```css
.example-div-border-left {
	border-left-color: green;
	border-left-style: solid;
	border-left-width: 2px;
}

.example-div-border-left-shorthand {
	border-left: 2px solid;
}
```

As with padding and margin, border is added to the total size of an element, unless there is no room, in which case it pushes the content in to make room.

## Box Sizing

As mentioned in the previous sections, by default, padding and border are *added* to the starting size of an element. This means that in cases where the size of a box is defined using width and/or height, if padding or border are added, the final size of the box is larger than the size originally defined. Like so:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder: 10px solid;\n\tpadding: 3rem;\n\twidth: 50%;\n}",
  "tab": "css"
}
```

As you can see, the div is larger than 50% of the width of the container because the padding and border are added to that.

With the **box-sizing** property, we can set the padding and border to *push in* from the defined size of an element rather than adding to it using the value **border-box**. This allows you to preserve your intended sizing:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder: 10px solid;\n\tbox-sizing: border-box;\n\tpadding: 3rem;\n\twidth: 50%;\n}",
  "tab": "css"
}
```

With border-box applied, the box is now exactly 50% of the container and the padding and border have been added *within* that space.

This feature is incredibly useful.

## Interactive Demo

> [!TIP] Try this
> Below is a little experiment where you can play with the box model properties and and get a sense of how they interact.

```demo
{
  "html": "<div class=\"dominant-example box-model-demo\">\n\n\t<div class=\"controls\">\n\t\t\n\t\t<div class=\"control-group\">\n\t\t\t\n\t\t\t<h3 class=\"outer-div-heading\" id=\"outer-div-controls\">Outer Div Controls</h3>\n\t\t\n\t\t\t<label for=\"outer-div-margin\" id=\"outer-div-margin-amount\">Margin: 10px</label>\n\n\t\t\t<input id=\"outer-div-margin\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"outer-div-padding\" id=\"outer-div-padding-amount\">Padding: 10px</label>\n\n\t\t\t<input id=\"outer-div-padding\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"outer-div-border\" id=\"outer-div-border-amount\">Border-Width: 1px</label>\n\n\t\t\t<input id=\"outer-div-border\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">\n\t\t\t\n\t\t</div>\n\t\t\n\t\t<div class=\"control-group\">\n\t\t\t\n\t\t\t<h3 class=\"inner-div-1-heading\" id=\"inner-div-1-controls\">Inner Div 1 Controls</h3>\n\t\t\n\t\t\t<label for=\"inner-div-1-margin\" id=\"inner-div-1-margin-amount\">Margin: 10px</label>\n\n\t\t\t<input id=\"inner-div-1-margin\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-1-padding\" id=\"inner-div-1-padding-amount\">Padding: 10px</label>\n\n\t\t\t<input id=\"inner-div-1-padding\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-1-border\" id=\"inner-div-1-border-amount\">Border-Width: 1px</label>\n\n\t\t\t<input id=\"inner-div-1-border\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">\n\t\t\t\n\t\t</div>\n\t\t\n\t\t<div class=\"control-group\">\n\t\t\t\n\t\t\t<h3 class=\"inner-div-2-heading\" id=\"inner-div-2-controls\">Inner Div 2 Controls</h3>\n\t\t\n\t\t\t<label for=\"inner-div-2-margin\" id=\"inner-div-2-margin-amount\">Margin: 10px</label>\n\n\t\t\t<input id=\"inner-div-2-margin\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-2-padding\" id=\"inner-div-2-padding-amount\">Padding: 10px</label>\n\n\t\t\t<input id=\"inner-div-2-padding\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-2-border\" id=\"inner-div-2-border-amount\">Border-Width: 1px</label>\n\n\t\t\t<input id=\"inner-div-2-border\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">\n\t\t\t\n\t\t</div>\n\t\t\n\t</div>\n\n\t<div id=\"outer-div\">\n\t\t<div id=\"inner-div-1\" class=\"inner-div\">\n\t\t\tInner Div 1\n\t\t</div>\n\t\t<div id=\"inner-div-2\" class=\"inner-div\">\n\t\t\tInner Div 2\n\t\t</div>\n\t</div>\n\n</div>\n\n<script>\n\t\t\tdocument.addEventListener(\"DOMContentLoaded\", () => {\n\t\t\t\tfunction adjuster( select ) {\n\n\t\t\t\t\t// Margin Selectors\n\t\t\t\t\tvar margin = document.getElementById( select + '-margin' ),\n\t\t\t\t\t\tmarginDiv = document.getElementById( select + '-margin-amount' ),\n\t\t\t\t\t\touterDiv = document.getElementById( select );\n\n\t\t\t\t\t// Update Margin\n\t\t\t\t\tmargin.onchange = function() {\n\t\t\t\t\t\tmarginDiv.innerHTML = 'Margin: ' + this.value + 'px';\n\t\t\t\t\t\touterDiv.style.margin = this.value + 'px';\t\n\t\t\t\t\t}\n\n\t\t\t\t\t// Padding Selectors\n\t\t\t\t\tvar padding = document.getElementById( select + '-padding' ),\n\t\t\t\t\t\tpaddingDiv = document.getElementById( select + '-padding-amount' );\n\n\t\t\t\t\t// Update Padding\n\t\t\t\t\tpadding.onchange = function() {\n\t\t\t\t\t\tpaddingDiv.innerHTML = 'Padding: ' + this.value + 'px';\n\t\t\t\t\t\touterDiv.style.padding = this.value + 'px';\n\t\t\t\t\t}\n\n\t\t\t\t\t// Border Selectors\n\t\t\t\t\tvar border = document.getElementById( select + '-border' ),\n\t\t\t\t\t\tborderDiv = document.getElementById( select + '-border-amount' );\n\n\t\t\t\t\t// Update Border\n\t\t\t\t\tborder.onchange = function() {\n\t\t\t\t\t\tborderDiv.innerHTML = 'Border-Width: ' + this.value + 'px';\n\t\t\t\t\t\touterDiv.style.borderWidth = this.value + 'px';\n\t\t\t\t\t}\n\t\t\t\t\t\n\t\t\t\t};\n\n\t\t\t\tadjuster('outer-div');\n\n\t\t\t\tadjuster('inner-div-1');\n\n\t\t\t\tadjuster('inner-div-2');\n\t\t\t});\n\t\t</script>",
  "css": ":root {\n\t--color-blue-dark: #4f6388;\n\t--color-orange: lightsalmon;\n}\n\n.box-model-demo {\n\tbox-shadow: 0 4px 7px rgba( 0, 0, 0, .3 );\n\ttext-align: center;\n}\n\n.box-model-demo label {\n\tdisplay: block;\n}\n\n.box-model-demo #outer-div, .box-model-demo .inner-div {\n\tbackground-color: var(--color-blue-dark);\n\tborder: 1px solid #c3d8ff;\n\tmargin: 10px;\n\tpadding: 10px;\n\ttransition: all .3s;\n}\n\n.box-model-demo .inner-div {\n\tbackground-color: var(--color-orange);\n\tcolor: white;\n\tfont-weight: bold;\n\ttext-shadow: 0 0 3px rgba( 0, 0, 0, .4 );\n}\n\n#inner-div-2 {\n\tbackground-color: rgb(76, 185, 185);\n}\n\n.box-model-demo h3 {\n\tfont-size: 1.2rem;\n\tmargin: .5rem 0 1rem;\n}\n\n.box-model-demo h3:before {\n\tcontent: '◼ ';\n\tfont-size: 1.5rem;\n}\n\n.outer-div-heading:before {\n\tcolor: var(--color-blue-dark);\n}\n\n.inner-div-1-heading:before {\n\tcolor: var(--color-orange);\n}\n\n.inner-div-2-heading:before {\n\tcolor: rgb(76, 185, 185);\n}\n\n.box-model-demo .controls {\n\tpadding-top: 2rem;\n}\n\n.box-model-demo .control-group {\n\tmargin-bottom: 1.5rem;\n}\n\n.box-model-demo input[type=range] {\n\tmax-width: 11rem;\n\twidth: 80%;\n}\n\n@media ( min-width: 550px ){\n\t.box-model-demo .controls {\n\t\tdisplay: flex;\n\t}\n\n\t.box-model-demo .control-group {\n\t\tborder-right: 1px solid #ddd;\n\t\tpadding: 1rem;\n\t\twidth: 33.3%;\n\t}\n\n\t.box-model-demo .control-group:last-child {\n\t\tborder: none;\n\t}\n}\n"
}
```

## Video Lesson

The following video demo is fully interactive. You can pause at any time to directly edit the code, and resume playback to restore to where you left off.

[Watch the video lesson](https://scrimba.com/s0afua)

## Practice Exercise

[Take the quiz on the Guidebook site](https://htmlandcssguidebook.com/quizzes/css-box-model)

## Resource Links

- [Everything You Need to Know About CSS Margins](https://www.smashingmagazine.com/2019/07/margins-in-css/)
