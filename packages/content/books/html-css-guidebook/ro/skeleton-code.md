# Codul schelet {#skeleton-code}

Există un anumit cod care trebuie să fie în **orice** document HTML, ca să dea o structură de bază și să-i spună browserului câteva informații importante despre pagină.

## Privire de ansamblu {#overview}

Mai întâi, hai să ne uităm în mare la un cod schelet obișnuit. Apoi îl desfacem pe elemente, unul câte unul.

```html
<!DOCTYPE html>
<html lang="en-US">

<head>

	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">

	<title>Page Title</title>

	<!--Additional elements for browsers and robots go here-->

</head>

<body>
	<!--Elements visible to users go here-->
</body>

</html>
```

*Observă instrucțiunile despre unde merge conținutul în plus. Sunt comentarii HTML, adică notițe pentru autor.*

## Doctype {#doctype}

`doctype` îi spune pur și simplu browserului ce versiune de HTML folosește documentul. Pentru aproape tot ce se face azi, cea mai potrivită e valoarea simplă „html”.

Acest tag se închide singur.

```html
<!DOCTYPE html>
```

## HTML {#html}

Elementul `html` e un container pentru tot ce e într-un document HTML. Singurul lucru care stă în afara acestui tag este `doctype`.

Atributul `lang` le spune browserului și motorului de căutare limba (cea a oamenilor, nu a codului) în care e scris conținutul site-ului. Pentru ce facem noi aici, folosim „en”, pentru engleză. După liniuță, punem „US”, ca să arătăm că site-ul folosește engleza din Statele Unite.

```html
<html lang="en-US">
</html>
```

## Head {#head}

Elementul `head` există ca să țină tot felul de conținut care **nu se afișează** pe pagina propriu-zisă. În mare parte, conținutul din `head` e acolo ca să le dea browserului, motoarelor de căutare și altor roboți informații importante despre pagină.

```html
<head>
<!--Elements for browsers and robots goes here goes here-->
</head>
```

## Meta {#meta}

Elementul `meta` poate avea mai multe atribute diferite, prin care îi transmite browserului informații importante.

Acest tag se închide singur.

### Meta charset {#charset-meta}

Orice pagină trebuie să aibă tagul `meta` cu atributul `charset`, care arată ce fel de tastatură s-a folosit la scrierea codului paginii. Tastaturile americane folosesc codificarea „UTF-8”, deci asta e valoarea potrivită pentru ce facem noi. Codul trebuie să fie mereu exact același.

```html
<meta charset="UTF-8">
```

### Meta viewport {#viewport-meta}

Orice pagină trebuie să aibă și tagul `meta` cu atributele de mai jos pentru viewport. Codul ăsta spune că browserul nu trebuie să mărească pagina (zoom) și trebuie să respecte orice cod CSS responsive. Codul trebuie să fie mereu exact același.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Title {#title}

Elementul `title` trebuie să conțină un titlu unic, care arată conținutul sau scopul paginii. Titlul ăsta nu apare pe pagina propriu-zisă, dar e cel care apare în tabul browserului și în rezultatele căutărilor pe Google și pe alte motoare de căutare.

```html
<title>Page Title</title>
```

## Body {#body}

Elementul `body` ține tot conținutul care se afișează pe pagina propriu-zisă. Tot ce trebuie să vadă un utilizator sau tot ce trebuie să poată folosi trebuie pus în `body`.

```html
<body>
<!--Elements visible to users goes here-->
</body>
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0ov4o)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-skeleton)
