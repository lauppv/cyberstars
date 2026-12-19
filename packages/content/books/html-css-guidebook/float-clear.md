# Float & Clear

Floats are a tool for wrapping text or other content around a particular element. Once used broadly for layouts, floats are now, more properly, used primarily for basic text flows.

## Float

The CSS `float` property allows you to place an element on either the `left` or `right` side of the container while other content wraps or flows around it on the opposite side.

An element can be floated `right`:

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>",
  "css": ".float-image-example {\n\tfloat: right;\n\tmargin: 0 0 .5rem .5rem;\n}",
  "tab": "css"
}
```

An element can also be floated `left`:

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>",
  "css": ".float-image-example {\n\tfloat: left;\n\tmargin: 0 .5rem .5rem 0;\n}",
  "tab": "css"
}
```

You can also *disable* a previously set float using `float: none;`

## Clear

When an element is floated, all following content will wrap around it, so long as there is space. For example:

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore.</p>\n\n<h3>Nine Lives</h3>",
  "css": ".float-image-example {\n\tfloat: left;\n\tmargin: 0 .5rem .5rem 0;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above examples, try removing the floats. What happens to the layout without them? What happens when you add them back in? What about when you change the side to which the image is floated?

For an element that follows an element that is floated, you can apply the `clear` property to cause it to break to below the floated element rather than wrapping to its side.

> The clear property exists to stop an element from wrapping around another element that is floated.

`clear` can accept a value of `left` to clear an element floated left, `right` to clear an element floated right, or `both`, which clears all floats.

A good metaphor for `clear` is that it is like an invisible bar at the top of the element that sticks out to the side defined and forces the element to below anything the bar hits.

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore.</p>\n\n<h3>Nine Lives</h3>",
  "css": ".float-image-example {\n\tfloat: left;\n\tmargin: 0 .5rem .5rem 0;\n}\n\nh3 {\n\tclear: both;\n}",
  "tab": "css"
}
```

> [!TIP] Try this
> In the above example, try changing the values for `float` and for `clear`. What happens when they match? What happens when they don't?

## Video Lesson

The following video demo is fully interactive. You can pause it at any time to directly edit the code, and resume playback to pickup where you left off.

[Watch the video lesson](https://scrimba.com/s0t6ij)

## Practice Exercise

[Take the quiz on the Guidebook site](https://htmlandcssguidebook.com/quizzes/css-floats)
