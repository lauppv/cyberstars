# Variables

Also known as **CSS Custom Properties**, variables allow you to create a **named value** that can be reused throughout your CSS, similar to how letters stand in for numbers in algebraic variables.

## Defining Variables

Variable names must be prefixed with two dashes: `--`, and they can be written like ordinary CSS declarations: `--variable-name: #eee;` They should be defined within an element and can only be used on elements that are children of the element in which they are defined. For variables you wish to use throughout your CSS, define them using `html` as the selector. (You sometimes also see `:root` used as a selector for global variables. This is the same as using `html`.)

### Defining a variable that can be used anywhere in the CSS

```css
html {
	--color-gray-light: #eee;
}
```

### Defining a variable that can only be used in the site header

```css
.site-header {
	--color-gray: #444;
}
```

## Redefining and Overriding

As with any normal CSS property, variable definitions can be overriden by redeclaring them later in the document or on a selector with higher specificity. All instances of the variable in use will reflect the new value.

A common use for this might be with media queries:

```css
html {
	--font-size: 17px;
}

@media( min-width: 600px ) {
	html {
		--font-size: 20px;
	}
}
```

You might also use this to create component-specific overrides:

```css
:root{
	--color-text: #333;
}

html {
	color: var(--color-text);
}

.sidebar {
	--color-text: white;

	background-color: blue;
}
```

## Using Variables

Variables can be used in place of a relevant value by expressing the name within the parenthesis of `var()`.

```css
h2 {
	color: var(--color-gray);
}
```

## Video Lesson

The following video demo is fully interactive. You can pause at any time to directly edit the code, and resume playback to restore to where you left off.

[Watch the video lesson](https://scrimba.com/s0taoa)

## Resource Links

- [Everything You Need to Know About Variables](https://medium.freecodecamp.org/everything-you-need-to-know-about-css-variables-c74d922ea855)
- [CSS Custom Properties in the Cascade](https://www.smashingmagazine.com/2019/07/css-custom-properties-cascade/)
