# Variabile {#variables}

Cunoscute și ca **proprietăți CSS personalizate** (CSS Custom Properties), variabilele îți permit să creezi o **valoare cu nume** care poate fi refolosită în tot CSS-ul tău, cam cum literele țin locul numerelor în variabilele din algebră.

## Definirea variabilelor {#defining-variables}

Numele variabilelor trebuie să înceapă cu două liniuțe, `--`, și pot fi scrise ca niște declarații CSS obișnuite: `--variable-name: #eee;` Ele trebuie definite într-un element și pot fi folosite doar pe elementele care sunt copiii elementului în care sunt definite. Pentru variabilele pe care vrei să le folosești în tot CSS-ul, definește-le cu `html` ca selector. (Uneori vezi și `:root` folosit ca selector pentru variabile globale. E același lucru ca `html`.)

### Definirea unei variabile care poate fi folosită oriunde în CSS {#defining-a-variable-that-can-be-used-anywhere-in-the-css}

```css
html {
	--color-gray-light: #eee;
}
```

### Definirea unei variabile care poate fi folosită doar în headerul site-ului {#defining-a-variable-that-can-only-be-used-in-the-site-header}

```css
.site-header {
	--color-gray: #444;
}
```

## Redefinire și suprascriere {#redefining-and-overriding}

Ca la orice proprietate CSS obișnuită, definițiile variabilelor pot fi suprascrise dacă le declari din nou mai târziu în document sau pe un selector cu specificitate mai mare. Toate locurile unde e folosită variabila vor primi noua valoare.

Un caz des întâlnit pentru asta sunt media queries:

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

Poți folosi asta și ca să creezi suprascrieri doar pentru o anumită componentă:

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

## Folosirea variabilelor {#using-variables}

Variabilele pot fi folosite în locul unei valori potrivite, scriind numele lor între parantezele lui `var()`.

```css
h2 {
	color: var(--color-gray);
}
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0taoa)

## Resurse {#resource-links}

- [Tot ce trebuie să știi despre variabile](https://medium.freecodecamp.org/everything-you-need-to-know-about-css-variables-c74d922ea855)
- [Proprietățile CSS personalizate în cascadă](https://www.smashingmagazine.com/2019/07/css-custom-properties-cascade/)
