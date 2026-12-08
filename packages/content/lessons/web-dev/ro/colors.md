Deschide o cutie mare de creioane colorate și citește numele de pe ele: „albastru-cer”, „verde-pădure”, „roșu-cărămiziu”. Fiecare nume e o culoare anume. Și CSS-ul are o cutie ca asta, cu vreo 140 de nume de culori.

## Nume de culori

Ai folosit deja câteva: `steelblue`, `teal`, `firebrick`. Iată și altele din aceeași cutie:

```css preview
<style>
  /* show */
  h1 {
    color: navy;
  }

  h2 {
    color: darkolivegreen;
  }

  p {
    color: dimgray;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Numele se citesc ușor în CSS-ul tău. Știi cum va arăta `tomato` sau `gold` înainte să încerci. Cele mai multe sunt cuvinte obișnuite din engleză, uneori cu `dark` (închis), `light` (deschis) sau `medium` (mediu) în față: `darkgreen`, `lightblue`, `mediumpurple`.

Câteva de încercat: `crimson`, `chocolate`, `darkcyan`, `darkslategray`, `indigo`, `maroon`, `olive`, `sienna`, `tomato`.

## Text care nu e chiar negru

Textul negru curat pe o pagină albă obosește ochii. Multe site-uri folosesc în schimb un gri foarte închis sau un albastru foarte închis. Se citește la fel de ușor, dar pare mai blând. Încearcă `darkslategray` pe paragrafele tale și uită-te la diferență.

## Strică-l intenționat

Scrie greșit un nume sau inventează unul:

```css preview
<style>
  /* show */
  p {
    color: darkgrey-blue;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Nu există așa o culoare. Așa că browserul aruncă toată declarația, iar paragrafele rămân negre. Nu vezi nicio eroare: culoarea pur și simplu nu se schimbă. Un nume trebuie să fie unul dintre cele pe care le știe CSS-ul, scris ca un singur cuvânt, fără spații și fără `-`.

---

## Misiune: Culori mai blânde

**Ce vei vedea**: paragrafele tale într-o culoare închisă și blândă, cum ar fi dark slate grey, și titlul The Greenhouse în culoarea lui.

Paragrafele paginii tale sunt încă negre, la fel și titlul The Greenhouse.

- Paragrafele care nu sunt avertismente au un nume de culoare ales de tine, nu negru.
- Titlurile mici care nu sunt ture au o culoare aleasă de tine, nu negru.
