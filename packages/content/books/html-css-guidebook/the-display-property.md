# The Display Property

The **display** property determines the basic layout behavior of an element. Most elements have a default value of either `block` or `inline`.

## Block

Block behavior makes elements stack one-below-another. Think of it like upside-down gravity: the elements fall to the top of the page and land below the one that came before. They also stretch horizontally to fill all the space available in the container.

*Note that in this example, space has been added between the divs to make them easier to see.*

```demo
{
  "html": "<div>A div</div>\n<div>A div</div>\n<div>A div</div>",
  "css": "div {\n\tbackground-color: lightblue;\n\theight: 2rem;\n\tmargin-bottom: .2rem;\n}",
  "tab": "html"
}
```

Headings, paragraphs, divs, and many more elements behave as block by default.

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<p>A paragraph of text.</p>\n\n<h2>Heading 2</h2>\n\n<div>Some text in a div.</div>",
  "css": "",
  "tab": "html"
}
```

Note that even though none of the elements in the above example contain enough text to fill all the horizontal space available, each is surrounded by an invisible box that extends all the way to the right edge of the container. We can make that box visible by adding a background color.

*Note that in this example the space between the elements results from the browser's default margin for those elements.*

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<p>A paragraph of text.</p>\n\n<h2>Heading 2</h2>\n\n<div>Some text in a div.</div>",
  "css": "h1, h2, p, div {\n\tbackground-color: lightblue;\n}",
  "tab": "css"
}
```

## Inline

Inline behavior causes elements to be positioned in a horizontal line from left to right, just like words in a paragraph. And just like text, they wrap to a new line when they run out of room.

```demo
{
  "html": "<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>",
  "css": "html{\n\tline-height: 1.6;\n}\n\nspan {\n\tbackground-color: lightcoral;\n\tpadding: 0 2rem;\n}",
  "tab": "css"
}
```

Inline elements also behave like words when placed *within* a string of text, such as the `strong` element in the following example:

```demo
{
  "html": "<p>This is a paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag is placed within the body of text. Notice how it does not break the flow of the text, but flows naturally within it.</p>",
  "css": "",
  "tab": "html"
}
```

## Inline-Block

We run into issues when we try to apply vertical (top & bottom) padding, margin, or border to **inline** elements. In order to preserve the position of the text on a line, those properties don't affect the element's position:

```demo
{
  "html": "<p>This is a long paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag has padding, margin, and border applied. Notice how they work as expected on the horizontal axis, but do not cause the element to reposition on the vertical axis, which in turn causes weird overlapping.</p>",
  "css": "strong {\n\tbackground-color: lightcoral;\n\tborder: 2px solid lightgreen;\n\tmargin: 1rem;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

We could use `display: block;`, but that would cause the element to stretch horizontally all the way across the container:

```demo
{
  "html": "<p>This is a long paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag has padding, margin, and border applied, and is set to display: block. Notice how it now stretches horizontally across the container, pushing the neighboring content to the top and bottom.</p>",
  "css": "strong {\n\tbackground-color: lightcoral;\n\tborder: 2px solid lightgreen;\n\tdisplay: block;\n\tmargin: 1rem;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

So instead we can use the hybrid `display: inline-block;`, which keeps the limited width and sits in a horizontal line like text, but respects vertical padding, margin, and border:

```demo
{
  "html": "<p>This is a long paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag has padding, margin, and border applied, and is set to display: inline-block. Notice how it keeps its basic width and positioning but now respects vertical padding, margin, and border.</p>",
  "css": "strong {\n\tbackground-color: lightcoral;\n\tborder: 2px solid lightgreen;\n\tdisplay: inline-block;\n\tmargin: 1rem;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

The above example is unlikely to be a common scenario for use of `inline-block`, but it can come in handy for all sorts of reasons, such as when styling links to look like buttons:

```demo
{
  "html": "<a href=\"#\">Link</a> <a href=\"#\">Another</a> <a href=\"#\">Third</a> <a href=\"#\">Fourth</a> <a href=\"#\">Fifth</a> <a href=\"#\">Sixth</a> <a href=\"#\">Seventh</a> <a href=\"#\">Eighth</a>",
  "css": "a {\n\tbackground-color: lightcoral;\n\tborder-radius: .5rem;\n\tbox-shadow: 2px 2px #444;\n\tdisplay: inline-block;\n\tmargin: .5rem;\n\tpadding: 1rem 2rem;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the example above, what happens if you change the `display` value to `inline`? What if you change it to `block`? This is a good demonstration of the differences between them.

## None

Occasionally, we want to visually remove an element from the page entirely, including any effect it might have on the rest of the page's layout. Examples might include a modal dialog that is hidden until a user takes an action to show it, or the contents of a collapsed accordion element, on the contents of a dropdown menu when not in use. For this, we can use `display: none;`, which causes the element to behave as though it doesn't exist at all.

```demo
{
  "html": "<div>There is a hidden paragraph <em>after</em> me in the HTML</div>\n\n<p>I am a paragraph that is hidden.</p>\n\n<div>There is a hidden paragraph <em>before</em> me in the HTML</div>",
  "css": "p {\n\tdisplay: none;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the example above, try changing the value of the `display` property to `block`. Notice how the hidden element appears. Change it back to `none` and notice how it disappears again and the layout closes the gap where it was.

## Other Display Values

There are a number of other possible values for the `display` property, including `display: flex;` and `display: grid;`, but those serve an entirely different purpose and are covered in the chapters about Flexbox and CSS Grid respectively.

## Video Lesson

The following video demo is fully interactive. You can pause it at any time to directly edit the code, and resume playback to pickup where you left off.

[Watch the video lesson](https://scrimba.com/s0ogll)

## Practice Exercise

[Take the quiz on the Guidebook site](https://htmlandcssguidebook.com/quizzes/css-display)
