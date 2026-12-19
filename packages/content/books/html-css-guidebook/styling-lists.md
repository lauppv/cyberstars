# Styling Lists

By default, list items have either bullets or numbers, depending on the list type. However, CSS offers a number of techniques for customizing the **style** and **positioning** of list item markers.

## List Style Type

The `list-style-type` property determines what style of bullet or numeric indicator is applied to each list item. This property will work if applied to the list as a whole (`ul` or `ol`), or if it is applied directly to the list items (`li`). Some common possible values are:

- `disc`: The default value. A filled circle.
- `none`: No marker is shown.
- `circle`: A hollow circle.
- `square`: A filled square.
- `decimal`: Decimal numbers, counting up from 1.
- `decimal-leading-zero`: Decimal numbers with a leading zero, counting up from 01.
- `upper-roman`: Uppercase roman numerals, counting up from I.
- `lower-roman`: Lowercase roman numerals, counting up from i.
- `upper-latin`: Uppercase alphabetical letters, counting up from A.
- `lower-latin`: Lowercase alphabetical letters, counting up from a.

## Nested Lists

By default, a list nested inside another list receives different bullets/numbers from the parent list. This is great for creating visual distinction between the different levels of hierarchy. To create custom nested list styles, you can use a decendant selector. `ul ul` selects for any list inside another list. And `ul ul ul` selects for any list nested at least two deep. And so on.

```demo
{
  "html": "<ul>\n\n<li>List Item</li>\n\n\t<li>List Item\n\n\t\t<ul>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t</ul>\n\n\t</li>\n\n\t<li>List Item</li>\n\n</ul>\n\n<ol>\n\n\t<li>List Item</li>\n\n\t<li>List Item\n\n\t\t<ol>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t</ol>\n\n\t</li>\n\n\t<li>List Item</li>\n\n</ol>",
  "css": "ul {\n\tlist-style-type: square;\n}\n\nul ul {\n\tlist-style-type: circle;\n}\n\nol {\n\tlist-style-type: upper-roman;\n}\n\nol ol {\n\tlist-style-type: lower-roman;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the example above, try out different values for `list-style-type` for the different lists. Can you figure out how to make only the nested `ol` show decimal numbers?

## Default Padding

By default, lists have a certain amount of `padding-left`, which is responsible for the indentation of the text. And, by default, the bullet sits inside of the padded area. If you wish to remove or adjust the indentation, you can simply apply a custom value, e.g. `padding-left: 0;`

## List Style Position

By default, the bullets / numeric indicator associated with list items are placed outside the layout, to the left of the alignment of the text. However, this can be changed using the `list-style-position` property. The default value is `outside`. By changing the value to `inside`, the bullets / indicators are treated like a part of the text. This is perhaps best understood by example:

```demo
{
  "html": "<h2>Position Outside (default)</h2>\n\n<ul>\n\n\t<li>“But now,\" says the Once-ler, \"now that you are here, the word of the Lorax seems perfectly clear. Unless someone like you cares a whole awful lot, nothing is going to get better. It is not.”</li>\n\n\t<li>Catch! calls the Once-ler. He lets something fall. It is a Truffula Seed. It is the last one of all! You are in charge of the last of the Truffula Seeds. And Truffula Trees are what everyone needs.</li>\n\n</ul>\n\n<h2>Position Inside</h2>\n\n<ul class=\"inside-list\">\n\n\t<li>“But now,\" says the Once-ler, \"now that you are here, the word of the Lorax seems perfectly clear. Unless someone like you cares a whole awful lot, nothing is going to get better. It is not.”</li>\n\n\t<li>Catch! calls the Once-ler. He lets something fall. It is a Truffula Seed. It is the last one of all! You are in charge of the last of the Truffula Seeds. And Truffula Trees are what everyone needs.</li>\n\n</ul>",
  "css": ".inside-list {\n\tlist-style-position: inside;\n}",
  "tab": "css"
}
```

## Practice Exercise

[Take the quiz on the Guidebook site](https://htmlandcssguidebook.com/quizzes/css-list-styles)

## Resource Links

- [MDN CSS for Lists Documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Lists_and_Counters)
- [All About CSS Lists, Markers, And Counters](https://www.smashingmagazine.com/2019/07/css-lists-markers-counters/)
