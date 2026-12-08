Doi profesori îți dau temă pentru vineri și amândoi au aceeași putere. Care contează? De obicei cea venită ultima: e vestea cea mai nouă. În CSS, când două reguli au **exact același scor**, câștigă cea mai de jos din fișier.

## O egalitate

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  #scoruri .castigator td {
    color: gold;
  }

  #scoruri .intarziat td {
    color: gray;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr class="castigator"><td>Ana</td><td>12</td><td>castigator</td></tr>
  <tr class="intarziat"><td>Mihai</td><td>9</td><td>intarziat</td></tr>
  <tr class="castigator intarziat"><td>Ioana</td><td>12</td><td>castigator si intarziat</td></tr>
</table>
```

Ambii selectori au un id, o clasă și un tag: același scor. Un rând care e doar `castigator` e auriu, iar un rând care e doar `intarziat` e gri. Și un rând cu **ambele** clase, `class="castigator intarziat"`? E egalitate, așa că regula de mai jos câștigă: gri.

Schimbă ordinea celor două reguli în fișier și același rând devine auriu.

## Ordinea, intenționat

Asta e util. Pune întâi regulile generale și după ele cazurile speciale. Cazul special e mai jos, așa că el câștigă egalitățile. O foaie de stil se citește adesea așa: întâi toată pagina, apoi părțile, apoi cazurile speciale.

Ține minte, ordinea decide doar o **egalitate**. O regulă cu un scor mai mare câștigă oriunde ar fi în fișier.

## Strică-l intenționat

Pune cazul special primul:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  #scoruri .intarziat td {
    color: gray;
  }

  #scoruri .castigator td {
    color: gold;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr class="castigator"><td>Ana</td><td>12</td><td>castigator</td></tr>
  <tr class="intarziat"><td>Mihai</td><td>9</td><td>intarziat</td></tr>
  <tr class="castigator intarziat"><td>Ioana</td><td>12</td><td>castigator si intarziat</td></tr>
</table>
```

Un câștigător întârziat e acum auriu: regula gri a pierdut egalitatea. Când o regulă despre care știi că e corectă nu face nimic, caută o regulă cu același scor mai jos.

---

## Misiune: Întârziat, și până la urmă anulat

**Ce vei vedea**: rândul lui SL-103 e chihlimbariu. Un rând care e și întârziat și anulat arată ca unul anulat, nu ca unul întârziat.

SL-103 are întârziere. Iar un zbor poate fi întâi întârziat, apoi anulat. Atunci trebuie să apară ca anulat.

- Rândul zborului întârziat are clasa `delayed`.
- Celulele lui au o culoare a textului pe care zborurile care nu sunt nici întârziate, nici anulate nu o au.
- Un rând cu ambele clase, `delayed` și `cancelled`, își arată celulele altfel decât un rând care e doar întârziat.
