Deschide un site de știri pe un ecran mare de calculator. Textul nu merge de la o margine a ecranului la cealaltă. Stă într-o coloană la mijloc, cu spațiu gol pe ambele părți. Rânduri lungi de 2 metri ar fi imposibil de citit. Coloana aia e `body`-ul paginii, cu o lățime.

## Și body e o cutie

`<body>` e un element ca oricare altul, deci e o cutie ca oricare alta. Are:

- o lățime: în mod obișnuit, toată fereastra;
- un margin: browserele îi dau 8 pixeli pe fiecare parte. De asta nimic nu atinge marginea ferestrei. Inspectează-l ca să vezi.

Și tot ce ai învățat despre cutii merge pe el.

## O coloană la mijloc

```css preview
<style>
  html {
    background-color: #dde6f0;
  }

  body {
    background-color: white;
  }

  /* show */
  body {
    max-width: 800px;
    margin: 0 auto;
  }
  /* /show */
</style>
<h1>Statia noastra</h1>
<p>Statia face inconjurul Pamantului in 92 de minute. Aici locuiesc sase oameni, cu o sera plina de rosii si o sala de sport pe care o folosesc in fiecare zi.</p>
```

Pe un ecran lat, toată pagina stă într-o coloană de 800 de pixeli lățime, la mijloc. Pe un telefon, ia toată lățimea. E aceeași pereche ca înainte: un `max-width` și margin-uri `auto` în stânga și în dreapta.

Și fundalul? Un fundal pe `body` acoperă în continuare toată fereastra, nu doar coloana. Browserele folosesc fundalul lui body ca fundal al paginii.

## Puțin spațiu pe telefon

Cu `margin: 0 auto`, margin-urile din stânga și din dreapta ale lui body sunt 0 pe un telefon îngust. Așa că textul atinge marginile ecranului. Adaugă puțin padding înăuntru:

```css preview
<style>
  html {
    background-color: #dde6f0;
  }

  body {
    background-color: white;
  }

  /* show */
  body {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 16px;
  }
  /* /show */
</style>
<h1>Statia noastra</h1>
<p>Statia face inconjurul Pamantului in 92 de minute. Aici locuiesc sase oameni, cu o sera plina de rosii si o sala de sport pe care o folosesc in fiecare zi.</p>
```

## Strică-l intenționat

Dă-i lui body `width: 800px` în loc de `max-width`. Pe un ecran mare arată la fel. Pe un telefon, pagina are 800 de pixeli lățime și alunecă într-o parte. Mai ales pe body, vrei `max-width`.

---

## Misiune: O coloană pentru fiecare pagină

**Ce vei vedea**: pe un ecran de 1600 de pixeli lățime, fiecare pagină stă într-o coloană la mijloc, nu mai lată de 960 de pixeli. Pe un telefon, tot încape, iar nimic nu alunecă într-o parte.

Pe un ecran lat, rândurile paginilor tale merg de-a lungul întregii ferestre.

- Pe un ecran de 1600 de pixeli lățime, body-ul paginii are cel mult 960 de pixeli lățime.
- Body-ul e centrat în fereastră.
- Pe un telefon de 320 de pixeli lățime, nimic nu alunecă într-o parte.
- Lista echipajului primește aceeași coloană.
