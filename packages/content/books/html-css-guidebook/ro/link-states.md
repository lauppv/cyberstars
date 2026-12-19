# Stările linkurilor {#link-states}

Linkurile sunt elemente **interactive** și își pot schimba aspectul în funcție de starea în care se află interacțiunea lor cu utilizatorul. E important să scrii CSS pentru fiecare stare, ca să le **arăți vizual** utilizatorilor cum interacționează cu linkul.

## Linkuri obișnuite {#normal-links}

Linkurile se marchează cu tagul `<a>`.

```html
<a href="http://imdb.com">IMDB</a>
```

Iar linkurile în starea lor de bază pot fi stilizate selectând elementul în mod obișnuit:

```css
a {
	text-decoration: none;
}
```

## Visited {#visited}

Starea *visited* se referă la linkurile pe care utilizatorul a dat deja click. O poți stiliza selectând starea așa:

```css
a:visited {
	color: orange;
}
```

## Hover {#hover}

Starea *hover* se referă la linkurile peste care utilizatorul ține mouse-ul, dar fără să dea click. O poți stiliza selectând starea așa:

```css
a:hover {
	text-decoration: underline;
}
```

## Focus {#focus}

Starea *focus* se referă la linkurile pe care utilizatorul le selectează navigând cu tasta Tab. Starea aceasta e importantă pentru utilizatorii care nu pot folosi un mouse sau un ecran tactil. O poți stiliza selectând starea așa:

```css
a:focus {
	text-decoration: underline;
}
```

## Active {#active}

Starea *active* se referă la un link în momentul în care utilizatorul dă click pe el. O poți stiliza selectând starea așa:

```css
a:active {
	color: green;
}
```

## Ordinea selectorilor {#order-of-selectors}

Pentru că stilurile unei stări a linkului pot uneori să înlocuiască stilurile altei stări, e important să **scrii mereu stilurile pentru stările linkurilor în ordinea corectă**, ca să fii sigur că nu apar conflicte. Cea mai bună ordine este **starea implicită, visited, hover, focus, apoi active**. Poți ține minte ordinea asta cu o formulă mnemotehnică la îndemână: „**V**ery **H**ungry **F**eline **A**crobats” (acrobați felini foarte flămânzi). (Observă că este aceeași ordine ca în exemplul de mai jos.)

## Exemplu complet {#full-example}

```demo
{
  "html": "<a href=\"#\">A Link</a>",
  "css": "a {\n\tcolor: green;\n}\n\na:visited {\n\tcolor: cornflowerblue;\n}\n\na:hover {\n\tbackground-color: salmon;\n}\n\na:focus {\n\tbackground-color: red;\n\toutline: none;\n}\n\na:active {\n\tbackground-color: cornflowerblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să ții mouse-ul deasupra linkului. Încearcă să-l selectezi cu tasta Tab. Încearcă să dai click pe el. Vezi ce se întâmplă? Încearcă să adaugi propriul tău CSS pentru diferitele stări ale linkului.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0p5n5)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-link-states)
