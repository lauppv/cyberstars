# Advanced Typographic CSS

We've already covered the [basic CSS properties](typographic-properties.md) that govern typography in CSS, but there are a number of more advanced techniques that can provide additional control and unity to a site's type.

## Modular Scales

One of the key functions of typographic CSS, especially for headings, is to create a visual hierarchy of information. This can be achieved many ways, but one of the most common techniques is to use different type sizes for the various headings using the `font-size` property. Determining the size of each heading is a question of design, but one way to ensure a harmonious set of sizes is to use a little math. A **modular scale** for type uses a numeric ratio as a multiplier to arrive at each new size. For instance:

- Let's say we want to use a ratio of `1.5`.
- We know our body copy is sized to `1rem`.
- So to arrive at our next size, we multiply `1rem` by `1.5` to arrive at a value of `1.5rem`. That's our first heading size.
- To get our second size, we multiply out *first size* by the ratio. So `1.5rem` multiplied by `1.5` gives us a second size of `2.25rem`.
- Likewise, for a third size, we multiply the *second size*, by the ratio. That gives us a third size of `3.375rem`.
- And so on until we have as many sizes as we need.

Here it is in action. Notice how the sizes scale harmoniously:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "h1 {\n\tfont-size: 3.375rem;\n}\n\t\t\t\t\nh2 {\n\tfont-size: 2.25rem;\n}\n\t\t\t\t\nh3 {\n\tfont-size: 1.5rem;\n}",
  "tab": "css"
}
```

### Letting the Browser Do the Math

The modular scale technique is a nice design tool, but we can make things easier to manage by letting the browser do the math for us. To make this work, we'll need to make use of [CSS Variables](variables.md) and the CSS *calc function*, which is like an in-code calculator tool.

By creating each size as a variable, we can use the calc function to multiply the ratio by the previous size:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "html {\n\t--ratio: \t\t1.5;\n\t--size-one: \tcalc( 1rem * var(--ratio) );\n\t--size-two: \tcalc( var(--size-one) * var(--ratio) );\n\t--size-three: \tcalc( var(--size-two) * var(--ratio) );\n}\n\t\t\t\t\nh1 {\n\tfont-size: var(--size-three);\n}\n\t\t\t\t\nh2 {\n\tfont-size: var(--size-two);\n}\n\t\t\t\t\nh3 {\n\tfont-size: var(--size-one);\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> What happens if you try changing the value of the *ratio* variable? Notice how all the sizes are recalculated and all the type scales accordingly. Can you figure out how to create a fourth size?

## Responsive Type

As with everything on the web, typography should be *responsive* because there is no way to know what size screen any user might be using to view the page. Usually, this is as simple as sizing the type up in a series of [media queries](responsive-design.md) based on the user's viewport.

If we use absolute units like `px` to size our type, each individual element must be sized one-at-a-time in each new media query:

```css
h1 {
	font-size: 25px;
}
												  
h2 {
	font-size: 20px;
}
												  
@media ( min-width: 600px ) {
	
	html {
		font-size: 18px;
	}
												  
	h1 {
		font-size: 30px;
	}

	h2 {
		font-size: 22.5px;
	}											  
	
}
```

But there's a better way! By using the `rem` unit to size all type, the process becomes much easier. The `rem` unit is a *relative* unit, meaning, as long as all other elements are sized using the `rem` unit, we can change the size of all elements by changing a single number. This is because the definition of `1rem` is changeable. Specifically, `1rem` is equal to whatever font size is set on the `html` selector. By default, this is `16px`, but we can change this size to be whatever we want:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "h1 {\n\tfont-size: 2rem;\n}\n\t\t\t\t\nh2 {\n\tfont-size: 1.5rem;\n}\n\t\t\t\t\nh3 {\n\tfont-size: 1.25rem;\n}\n\n@media ( min-width: 600px ) {\n\n\thtml {\n\t\tfont-size: 20px;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> Try grabbing the lower-right corner of the demo above and resizing it. Notice how *all* the elements change size in response to the viewport size. What happens if you change the font size that is set in the media query?

### Responsive Modular Scale with Variables

While changing the value of `1rem` is a powerful technique for making type responsive, you might sometimes find that the jump in sizes between headings needs to use a larger ratio on desktop sizes than on mobile sizes. If you use a modular scale with calc and variables as shown above, you can simply change the *ratio variable* in a media query and all the size variables are recalculated at that viewport width:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "html {\n\t--ratio: \t\t1.2;\n\t--size-one: \tcalc( 1rem * var(--ratio) );\n\t--size-two: \tcalc( var(--size-one) * var(--ratio) );\n\t--size-three: \tcalc( var(--size-two) * var(--ratio) );\n}\n\nh1 {\n\tfont-size: var(--size-three);\n}\n\nh2 {\n\tfont-size: var(--size-two);\n}\n\nh3 {\n\tfont-size: var(--size-one);\n}\n\n@media ( min-width: 600px ) {\n\n\thtml {\n\t\t--ratio: 1.6;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> Try grabbing the lower-right corner of the demo above and resizing it. Notice how *all* the elements change size when the ratio variable changes. What happens if you change the number for the ratio variable in the media query?

## Video Lesson

[Watch the video lesson](https://scrimba.com/s0t0l1)

## Resource Links

- [Practical Typography: A Free Online Book on the Art of Typography](https://practicaltypography.com/)
- [Pro Web Type: A Free Online Book about Type on the Web](https://prowebtype.com/)
- [Typography for User Interfaces](https://viljamis.com/2016/typography-for-user-interfaces/)
- [A Practical Look at Choosing Typefaces](http://typecast.com/blog/show-and-tell-a-practical-look-at-choosing-type)
- [An Exploration of Type-Focused Websites](https://www.smashingmagazine.com/2013/10/an-exploration-of-type-focused-websites/)
- [Obnoxiously Readable Text with Viewport Units](https://www.zachleat.com/web/obnoxiously-readable/)

## Tool Links

- [A Tool for Creating Modular Type Scales](https://type-scale.com/)
- [HTML Character Entities Reference](https://www.toptal.com/designers/htmlarrows/)
