# Images

As well as text, browsers allow the use of images in web page content by **inserting** an image file where indicated in the HTML code. Only certain image **file types** are supported by most browsers.

## Common Image Formats

### JPEG

**JPEG** is a compressed bitmap format (meaning is has a defined size and grid of pixels). It is best for photos and images with a lot of detail. JPEG does not support transparency.

![JPEG Image](images/jpeg-example.jpg)

### SVG

**SVG** is a vector format that provides smooth graphics at any size. It supports transparency. In addition to its use in the `img` tag, it can also be directly pasted as code into HTML. This is especially useful because individual parts of an SVG can then be targeted by CSS for styling or animation.

> Vectors are the only type of images that can be scaled up to **any size** without loss of quality.

![SVG Image](images/svg-example.svg)

### PNG

**PNG** is a bitmap format that supports transparency. It is best for simple images and images that require transparency where SVG is not an option. SVG is often a better alternative these days.

![PNG Image](images/png-example.png)

### GIF

**GIF** is a bitmap format with index color (meaning each GIF only carries a limited number of colors). It supports transparency, but results are not smooth. However, it does support frame animations. While it is an inferior format compared to other modern options, it hangs around because it is convenient for sharing simple animations.

![GIF Image](images/gif-example.gif)

## The Image Element

An `img` is a self-closing element that pulls in an image file. It is an inline element by default (which is counterintuitive). Also important is that it is a self-closing tag and requires no separate closing tag.

> Image files should **always** be downloaded and added to your file structure, rather than being linked from another location on the internet.

### Required Attributes

The `src` attribute's value refers to the image file to be displayed. Like the `href` attribute for links, this can be a relative or an absolute URL.

```html
<!--Relative image path-->
<img src="folder/file.jpg">
											
<!--Absolute image path-->
<img src="http://domain.com/file.jpg">
```

The `alt` attribute contains descriptive text about the image. It is used by screen-readers and is also shown if the link to the image fails.

```demo
{
  "html": "<img src=\"images/kitten.jpg\" alt=\"Two tabby kittens\">",
  "css": ""
}
```

### Optional Attributes

The `width` and `height` attributes contain the image's dimensions in pixels. Though they use pixels, the units should not be written. (e.g. width="200" should be used instead of width="200px"). These attributes are used less these days because CSS is usually used to size images.

The `title` attribute contains text that displays in a tooltip popup when a mouse hovers over the image. It is NOT read by screen-readers. It is most often used to provide additional context or non-essential information about an image.

```demo
{
  "html": "<img src=\"images/kitten.jpg\" alt=\"Two tabby kittens\" width=\"350\" height=\"234\" title=\"This text shows when you hover!\">",
  "css": ""
}
```

> [!TIP] Try this
> In the above example, hover your mouse over the image to see how the `title` attribute shows up. Try changing the text of the `title` attribute and hover over the image again to see your change applied to the pop-up text.

## Inline SVG

"Inline SVG" refers to the practice of directly pasting `svg` code into an HTML document. There are many advantages to doing so, chiefly the possibility of styling individual parts of the `svg` with CSS. Classes and IDs can be applied to sub-elements of an `svg` for additional control.

```demo
{
  "html": "<svg version=\"1.1\" id=\"kiwi-svg\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\"\twidth=\"300px\" viewBox=\"0 65.326 612 502.174\">\n\n\t<ellipse class=\"ground\" fill=\"coral\" cx=\"283.5\" cy=\"487.5\" rx=\"259\" ry=\"80\"/>\n\t<path class=\"kiwi\" fill=\"cornflowerblue\" d=\"M210.333,65.331C104.367,66.105-12.349,150.637,1.056,276.449c4.303,40.393,18.533,63.704,52.171,79.03\nc36.307,16.544,57.022,54.556,50.406,112.954c-9.935,4.88-17.405,11.031-19.132,20.015c7.531-0.17,14.943-0.312,22.59,4.341\nc20.333,12.375,31.296,27.363,42.979,51.72c1.714,3.572,8.192,2.849,8.312-3.078c0.17-8.467-1.856-17.454-5.226-26.933\nc-2.955-8.313,3.059-7.985,6.917-6.106c6.399,3.115,16.334,9.43,30.39,13.098c5.392,1.407,5.995-3.877,5.224-6.991\nc-1.864-7.522-11.009-10.862-24.519-19.229c-4.82-2.984-0.927-9.736,5.168-8.351l20.234,2.415c3.359,0.763,4.555-6.114,0.882-7.875\nc-14.198-6.804-28.897-10.098-53.864-7.799c-11.617-29.265-29.811-61.617-15.674-81.681c12.639-17.938,31.216-20.74,39.147,43.489\nc-5.002,3.107-11.215,5.031-11.332,13.024c7.201-2.845,11.207-1.399,14.791,0c17.912,6.998,35.462,21.826,52.982,37.309\nc3.739,3.303,8.413-1.718,6.991-6.034c-2.138-6.494-8.053-10.659-14.791-20.016c-3.239-4.495,5.03-7.045,10.886-6.876\nc13.849,0.396,22.886,8.268,35.177,11.218c4.483,1.076,9.741-1.964,6.917-6.917c-3.472-6.085-13.015-9.124-19.18-13.413\nc-4.357-3.029-3.025-7.132,2.697-6.602c3.905,0.361,8.478,2.271,13.908,1.767c9.946-0.925,7.717-7.169-0.883-9.566\nc-19.036-5.304-39.891-6.311-61.665-5.225c-43.837-8.358-31.554-84.887,0-90.363c29.571-5.132,62.966-13.339,99.928-32.156\nc32.668-5.429,64.835-12.446,92.939-33.85c48.106-14.469,111.903,16.113,204.241,149.695c3.926,5.681,15.819,9.94,9.524-6.351\nc-15.893-41.125-68.176-93.328-92.13-132.085c-24.581-39.774-14.34-61.243-39.957-91.247\nc-21.326-24.978-47.502-25.803-77.339-17.365c-23.461,6.634-39.234-7.117-52.98-31.273C318.42,87.525,265.838,64.927,210.333,65.331\nz M445.731,203.01c6.12,0,11.112,4.919,11.112,11.038c0,6.119-4.994,11.111-11.112,11.111s-11.038-4.994-11.038-11.111\nC434.693,207.929,439.613,203.01,445.731,203.01z\"/>\n\n</svg>",
  "css": ""
}
```

> [!TIP] Try this
> In the above example, see if you can figure out how to change the color of the bird. What about the oval that forms its shadow?

## Video Lesson

The following video demo is fully interactive. You can pause it at any time to directly edit the code, and resume playback to pickup where you left off.

[Watch the video lesson](https://scrimba.com/s0s74o)

## Practice Exercise

[Take the quiz on the Guidebook site](https://htmlandcssguidebook.com/quizzes/html-images)

## Resource Links

- [Guide to Using SVG](https://css-tricks.com/using-svg/)

## Tool Links

- [IconSVG: A Tool for Creating Custom SVG Icons](https://iconsvg.xyz/)
- [Material Design Icons: Free Downloadable SVGs](https://material.io/tools/icons/?style=baseline)
- [Feather Icons: Free Downloadable SVGs](https://feathericons.com/)
- [UXWing Icons: Free Downloadable SVGs and PNGs](https://uxwing.com/)
- [Unsplash \| Free Stock Images](https://unsplash.com/)
