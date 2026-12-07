„Toți elevii din clasa a 7-a B, în picioare.” Nu toată școala, ci doar elevii dintr-o clasă. Și CSS-ul poate spune asta: stilizează un element doar când e **în** altul.

## Selectorul de descendenți: un spațiu

Doi selectori cu un spațiu între ei aleg elementele care sunt **în** primul:

```css preview
<style>
  td {
    background-color: lightyellow;
  }

  /* show */
  #scoruri td {
    padding: 8px;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
<p>Luna trecuta:</p>
<table>
  <tr><td>Ana</td><td>8</td></tr>
  <tr><td>Mihai</td><td>11</td></tr>
</table>
```

Asta înseamnă „fiecare `td` din elementul cu id-ul `scoruri`”. Celulele tabelului `#scoruri` primesc spațiu înăuntru. Celulele oricărui alt tabel de pe pagină rămân cum erau.

„În” înseamnă oriunde înăuntru: un copil, un nepot sau mai adânc. `td`-ul e într-un `tr`, într-un `tbody`, în tabel, iar spațiul îl găsește tot. Elementele dintr-un alt element, la orice adâncime, sunt **descendenții** lui.

## Citește-l de la dreapta la stânga

Browserul citește un selector de la capăt: „un `td`... care e în `#scoruri`”. Deci **ultima** parte e cea care primește stilul. `#scoruri td` stilizează celule. `td #scoruri` ar stiliza ceva numit `#scoruri` dintr-o celulă.

Încă câteva:

- `nav a`: linkurile dintr-un meniu, nu și celelalte linkuri ale paginii;
- `.card h3`: titlurile din carduri;
- `footer p`: paragrafele dintr-un subsol.

## Strică-l intenționat

Uită spațiul:

```css preview
<style>
  td {
    background-color: lightyellow;
  }

  /* show */
  #scoruri.td {
    padding: 8px;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
<p>Luna trecuta:</p>
<table>
  <tr><td>Ana</td><td>8</td></tr>
  <tr><td>Mihai</td><td>11</td></tr>
</table>
```

Acum înseamnă „elementul cu id-ul `scoruri` **și** clasa `td`”: un singur element care le are pe amândouă. Nu le are nimic, așa că nu se schimbă nimic. Un spațiu înseamnă „în”. Fără spațiu înseamnă „același element”.

---

## Misiune: Loc în tabelul zborurilor

**Ce vei vedea**: celulele tabelului zborurilor au spațiu înăuntru, iar tabelul docurilor arată exact ca înainte.

Celulele tabelului zborurilor sunt prea înghesuite. Tabelul docurilor e bine cum e.

- Fiecare celulă din tabelul zborurilor (`#flights`), antete și date, are cel puțin 8 pixeli de spațiu înăuntru, în stânga și în dreapta.
- Celulele tabelului docurilor nu se schimbă.
