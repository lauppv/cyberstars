Derulează un site lung de știri pe telefon. La început, bara cu numele site-ului și meniul lui urcă odată cu pagina. Apoi ajunge în partea de sus a ecranului și se oprește acolo. Oriunde ai fi în articol, meniul e mereu gata de folosit.

## `position: sticky`

Un element sticky stă în locul lui, ca orice alt element, până când pagina îl urcă la marginea ferestrei. Acolo se lipește. `top: 0` spune unde se oprește: la 0 pixeli de partea de sus a ferestrei.

```css preview scroll
<style>
  nav {
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  /* show */
  nav {
    position: sticky;
    top: 0;
  }
  /* /show */
</style>
<h1>Stirile scolii</h1>
<nav><a href="sport.html">Sport</a> · <a href="muzica.html">Muzica</a></nav>
<p>Echipa de fotbal a castigat sambata cu 3 la 1.</p>
<p>Sala de muzica are doua piane noi.</p>
<p>Saptamana asta, biblioteca e deschisa pana la 18:00.</p>
<p>Pranzul de vineri: paste si mere.</p>
<p>Excursia la Sibiu pleaca luni la 8:00.</p>
<p>Miercuri adu-ti adidasii pentru sport.</p>
<p>Expozitia de arta se deschide luna viitoare.</p>
```

Derulează în cadru. Titlul urcă și dispare. Meniul urcă și el, până ajunge în partea de sus a ferestrei. Apoi rămâne acolo, iar știrile se derulează pe sub el.

Meniul are o culoare de fundal. Știrile trec pe sub el, așa că fără fundal ai citi meniul și știrile una peste alta.

## Sticky sau fixed?

Și un element fix rămâne în fereastră. Dar își părăsește locul, iar pagina închide golul:

```css preview scroll
<style>
  nav {
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  /* show */
  nav {
    position: fixed;
    top: 0;
  }
  /* /show */
</style>
<h1>Stirile scolii</h1>
<nav><a href="sport.html">Sport</a> · <a href="muzica.html">Muzica</a></nav>
<p>Echipa de fotbal a castigat sambata cu 3 la 1.</p>
<p>Sala de muzica are doua piane noi.</p>
<p>Saptamana asta, biblioteca e deschisa pana la 18:00.</p>
<p>Pranzul de vineri: paste si mere.</p>
<p>Excursia la Sibiu pleaca luni la 8:00.</p>
<p>Miercuri adu-ti adidasii pentru sport.</p>
<p>Expozitia de arta se deschide luna viitoare.</p>
```

Înainte de orice derulare, meniul acoperă deja aproape tot titlul: pagina a început sub el. Un element sticky își păstrează locul, așa că la început nu ascunde nimic.

## Strică-l intenționat

Scoate `top: 0`:

```css preview scroll
<style>
  nav {
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  /* show */
  nav {
    position: sticky;
  }
  /* /show */
</style>
<h1>Stirile scolii</h1>
<nav><a href="sport.html">Sport</a> · <a href="muzica.html">Muzica</a></nav>
<p>Echipa de fotbal a castigat sambata cu 3 la 1.</p>
<p>Sala de muzica are doua piane noi.</p>
<p>Saptamana asta, biblioteca e deschisa pana la 18:00.</p>
<p>Pranzul de vineri: paste si mere.</p>
<p>Excursia la Sibiu pleaca luni la 8:00.</p>
<p>Miercuri adu-ti adidasii pentru sport.</p>
<p>Expozitia de arta se deschide luna viitoare.</p>
```

Derulează: meniul dispare ca orice alt rând. Browserul nu știe unde să-l oprească, așa că nu se lipește niciodată.

Un element sticky nu iese niciodată nici din cutia în care e. Pune meniul într-un header, cu titlul, și fă sticky doar meniul:

```css preview scroll
<style>
  nav {
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  /* show */
  nav {
    position: sticky;
    top: 0;
  }
  /* /show */
</style>
<header>
  <h1>Stirile scolii</h1>
  <nav><a href="sport.html">Sport</a> · <a href="muzica.html">Muzica</a></nav>
</header>
<p>Echipa de fotbal a castigat sambata cu 3 la 1.</p>
<p>Sala de muzica are doua piane noi.</p>
<p>Saptamana asta, biblioteca e deschisa pana la 18:00.</p>
<p>Pranzul de vineri: paste si mere.</p>
<p>Excursia la Sibiu pleaca luni la 8:00.</p>
<p>Miercuri adu-ti adidasii pentru sport.</p>
<p>Expozitia de arta se deschide luna viitoare.</p>
```

Derulează: meniul dispare odată cu headerul lui. Se lipește doar în header, iar headerul se derulează și dispare.

---

## Misiune: Mereu la îndemână

**Ce vei vedea**: derulează orice pagină a site-ului. Headerul, cu numele stației și meniul, rămâne în partea de sus a ferestrei până la sfârșitul paginii. Textul se derulează pe sub el și nu se mai vede.

Fiecare pagină a site-ului tău începe cu același header: numele stației și meniul. Pe o pagină lungă, meniul ăla e departe când cititorul derulează în jos.

- Pe fiecare pagină, headerul rămâne în partea de sus a ferestrei cât pagina se derulează.
- Merge și pe un calculator, și pe un telefon.
- Headerul are o culoare de fundal, așa că textul care se derulează pe sub el nu se vede prin el.
- Înainte de orice derulare, headerul nu acoperă nimic: cel mai mare titlu al paginii apare sub el.
