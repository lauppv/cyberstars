# Typographic Properties

The majority of content on a typical website consists of text, so it is no surprise that CSS offers many properties for **typographic customization**. The art of typography is a subject all its own, but here are some of the most common type-related CSS properties.

## Font-Family

`font-family` provides a list of fonts to use. The reason for providing multiple fonts is that the browser checks a user's system to see if the font is available. If it is not, it moves on to the next font specified. By providing a generic font type, like "sans-serif", it insures that a user's browser can use its default in the style if no other requested fonts are installed.

> Font names that **contain space characters** should be wrapped in **quotation marks**.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t\t\t\t",
  "css": "p {\n\tfont-family: Geneva, \"Lucida Sans\", Verdana, sans-serif;\n}",
  "tab": "css"
}
```

## Font-Size

Fonts can be sized using most CSS size units. (See the [reference guide](https://codepen.io/JosiahACC/pen/OQVrva).) If percentages are used, the font will be sized as a percentage of the parent element's font size.

`rem` units are a great choice.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n",
  "css": "p {\n\tfont-size: 1.2rem;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try changing the size in `rem` units to see what happens to the type. Can you think of other sizing units to try? What happens when you sue them?

## Font-Weight

`font-weight` determines whether the type displays as bold, normal, light, etcetera. The value can be set with keywords like "bold" or "normal", or with numeric values in increments of 100, with 400 as the equivalent of "normal".

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tfont-weight: bold;\n}",
  "tab": "css"
}
```

## Font-Style

`font-style` determines whether the type is normal or italic.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tfont-style: italic;\n}",
  "tab": "css"
}
```

## Color

There are a number of formats in which colors can be expressed in CSS. For a deeper explanation, see the [chapter on color formats](https://codepen.io/JosiahACC/pen/qxdLMX).

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tcolor: #4286f4;\n}",
  "tab": "css"
}
```

## Line-Height

`line-height` requires no units for the value. By default, the value is relative to the size of the type, so if the value is 2, the line-height is twice the font-size.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tline-height: 1.7;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try changing the number to adjust the `line-height`.

## Text-Transform

`text-transform` allows you to change the case of the text through CSS. It is usually better to do this in CSS rather than in the HTML because it is usually a style choice rather than a part of the meaning of the text.

Common values are: *capitalize, uppercase, lowercase,* and *none.* None simply gets rid of any values applied elsewhere.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.</p></pre>\n\t",
  "css": "p {\n\ttext-transform: uppercase;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try out the different values for `text-transform`. What happens when you try `capitalize`, `lowercase`, or `none`?

## Text-Decoration

`text-decoration` allows you to add or remove decorative elements applied to text, such as underlines or strike-throughs.

Common values are: *underline, overline, line-through,* and *none.* None simply gets rid of any values applied elsewhere.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.</p></pre>\n\t",
  "css": "p {\n\ttext-decoration: underline;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try out the different values for `text-decoration`. What happens when you try `overline`, `line-through`, or `none`?

## Letter-Spacing

`letter-spacing` controls the tracking or amount of space between each pair of letters. `em` is often a good choice of unit for this property because it is relative to the type to which it is applied.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.</p></pre>\n\t",
  "css": "p {\n\tletter-spacing: .3em;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try out the different values and different measurement units for `letter-spacing` to see what happens.

## Video Lesson

The following video demo is fully interactive. You can pause at any time to directly edit the code, and resume playback to restore to where you left off.

[Watch the video lesson](https://scrimba.com/s0suq9)

## Practice Exercise

[Take the quiz on the Guidebook site](https://htmlandcssguidebook.com/quizzes/css-type-basic)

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

> To learn more about styling type, read the chapter on [Advanced Typographic CSS](advanced-typographic-css.md).
