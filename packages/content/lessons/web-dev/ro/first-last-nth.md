Uită-te la un extras de cont tipărit sau la un orar mare. Adesea, fiecare al doilea rând e umbrit: alb, gri, alb, gri. Se numesc **dungi de zebră** și îți ajută ochiul să rămână pe rândul bun. CSS-ul poate alege fiecare al doilea rând după locul lui.

## Primul și ultimul

```css preview
<style>
  /* show */
  li:first-child {
    font-weight: bold;
  }

  li:last-child {
    color: gray;
  }
  /* /show */
</style>
<ul>
  <li>Sah</li>
  <li>Carti</li>
  <li>Puzzle-uri</li>
  <li>Domino</li>
</ul>
```

`:first-child` alege un element când e **primul** copil al părintelui lui. `:last-child` îl alege când e ultimul copil. Într-o listă, astea sunt primul și ultimul element.

## `:nth-child`

`:nth-child(...)` alege copiii după numărul lor, numărând de la 1:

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
  tr:nth-child(3) {
    color: gold;
  }
  /* /show */
</style>
<table id="scoruri">
  <thead>
    <tr><th scope="col">Nume</th><th scope="col">Puncte</th><th scope="col">Jocuri</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>12</td><td>5</td></tr>
    <tr><td>Mihai</td><td>9</td><td>4</td></tr>
    <tr><td>Ioana</td><td>7</td><td>4</td></tr>
    <tr><td>Radu</td><td>6</td><td>3</td></tr>
  </tbody>
</table>
```

Doar al treilea rând. Între paranteze mai poți scrie:

- `even`: al 2-lea, al 4-lea, al 6-lea... (pare)
- `odd`: primul, al 3-lea, al 5-lea... (impare)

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
  #scoruri tbody tr:nth-child(even) {
    background-color: #13294f;
  }
  /* /show */
</style>
<table id="scoruri">
  <thead>
    <tr><th scope="col">Nume</th><th scope="col">Puncte</th><th scope="col">Jocuri</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>12</td><td>5</td></tr>
    <tr><td>Mihai</td><td>9</td><td>4</td></tr>
    <tr><td>Ioana</td><td>7</td><td>4</td></tr>
    <tr><td>Radu</td><td>6</td><td>3</td></tr>
  </tbody>
</table>
```

Fiecare rând par din corpul tabelului e umbrit: dungi de zebră. Adaugă un rând și dungile urmează, fără nicio clasă de pus de mână.

## Strică-l intenționat

Pune `:nth-child` pe celule, nu pe rânduri:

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
  #scoruri td:nth-child(even) {
    background-color: #13294f;
  }
  /* /show */
</style>
<table id="scoruri">
  <thead>
    <tr><th scope="col">Nume</th><th scope="col">Puncte</th><th scope="col">Jocuri</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>12</td><td>5</td></tr>
    <tr><td>Mihai</td><td>9</td><td>4</td></tr>
    <tr><td>Ioana</td><td>7</td><td>4</td></tr>
    <tr><td>Radu</td><td>6</td><td>3</td></tr>
  </tbody>
</table>
```

Acum e fiecare a doua **celulă** din fiecare rând, așa că dungile merg în jos pe coloane, nu de-a curmezișul. `:nth-child` numără elementul pe care e pus, printre frații lui.

---

## Misiune: Dungi de zebră

**Ce vei vedea**: în corpul tabelului zborurilor, fiecare al doilea rând are fundalul lui, începând cu al doilea zbor. Celelalte rânduri rămân cum erau.

Rândurile tabelului zborurilor arată toate la fel și e ușor să treci pe rândul greșit.

- Rândurile pare din corpul tabelului zborurilor au un fundal pe care rândurile impare nu-l au.
