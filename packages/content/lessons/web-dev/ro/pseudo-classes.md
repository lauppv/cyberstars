Trece cu mouse-ul peste un buton de pe aproape orice site. Își schimbă puțin culoarea, ca și cum ar zice „da, poți să dai click pe mine”. Butonul însuși nu s-a schimbat. E într-o altă **stare**: mouse-ul e pe el. CSS-ul poate stiliza un element doar pentru starea aceea.

## `:hover`

O **pseudo-clasă** e un cuvânt după `:`. Alege un element doar cât timp e într-o anumită stare:

```css preview
<style>
  /* show */
  a:hover {
    color: gold;
  }
  /* /show */
</style>
<p>Esti nou in joc? <a href="https://en.wikipedia.org/wiki/Chess">Citeste despre sah</a> inainte sa incepi.</p>
```

Asta înseamnă „un link, cât timp mouse-ul e deasupra lui”. Du mouse-ul pe un link: devine auriu. Ia-l de acolo: revine.

Merge pe orice element:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  #scoruri td {
    padding: 4px 12px;
  }

  /* show */
  #scoruri tbody tr:hover {
    background-color: #1e3a5f;
  }
  /* /show */
</style>
<table id="scoruri">
  <thead>
    <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>12</td></tr>
    <tr><td>Mihai</td><td>9</td></tr>
    <tr><td>Ioana</td><td>7</td></tr>
  </tbody>
</table>
```

Fiecare rând al tabelului se luminează cât timp mouse-ul e pe el. Așa ochiul poate urmări rândul de la un capăt la altul, chiar și într-un tabel lat.

## Telefoanele

Un telefon nu are mouse, așa că nimic nu are mouse-ul deasupra. Unele telefoane folosesc o atingere scurtă ca pe un hover, altele nu. Așa că `:hover` e doar pentru ajutor în plus, niciodată pentru ceva de care oamenii au nevoie. Nu ascunde niciodată informații importante până la un hover.

## Strică-l intenționat

Pune un spațiu înainte de două puncte:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  #scoruri td {
    padding: 4px 12px;
  }

  /* show */
  #scoruri tbody tr :hover {
    background-color: #1e3a5f;
  }
  /* /show */
</style>
<table id="scoruri">
  <thead>
    <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>12</td></tr>
    <tr><td>Mihai</td><td>9</td></tr>
    <tr><td>Ioana</td><td>7</td></tr>
  </tbody>
</table>
```

Acum înseamnă „orice element **dintr-un** rând, cât timp mouse-ul e deasupra lui”. Celulele se luminează pe rând, nu tot rândul. `:` vine imediat după elementul la care se referă, fără spațiu.

---

## Misiune: Urmărește rândul

**Ce vei vedea**: trece cu mouse-ul peste un zbor și tot rândul lui se luminează, într-o culoare aleasă de tine. Ia mouse-ul de acolo și rândul revine.

Tabelul zborurilor e lat și e ușor să pierzi rândul pe care erai.

- Cât timp mouse-ul e deasupra unui rând din corpul tabelului zborurilor, rândul are un fundal.
- Fără mouse pe el, rândul nu are fundal.
