Părinții tăi zic „să fii acasă până la 9”. Bunica, care are grijă de tine în seara asta, zice „să fii acasă până la 8”. A cui regulă contează? De obicei cea mai **specifică**: cea pentru seara asta, nu pentru fiecare seară. Când două reguli CSS nu se înțeleg despre un element, și browserul o alege pe cea mai specifică.

## Specificitatea: un scor

Fiecare selector primește un scor după ce are în el. Scorul ăsta se numește **specificitate**:

- un **id**, ca `#scoruri`: cea mai mare greutate;
- o **clasă**, ca `.sfat`, sau o pseudo-clasă, ca `:hover`: o greutate medie;
- un **tag**, ca `td`: cea mai mică greutate.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  #scoruri td {
    color: white;
  }

  .castigator td {
    color: gold;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr class="castigator"><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

```html preview
<table id="scoruri">
  <tr class="castigator"><td>Ana</td><td>12</td></tr>
</table>
```

Ambele reguli sunt despre celulele Anei. `#scoruri td` are un id și un tag. `.castigator td` are o clasă și un tag. Un id câștigă în fața oricâtor clase. Așa că celulele rămân **albe**, chiar dacă regula aurie vine mai târziu.

## Cum câștigi

Ca să faci câștigătorul auriu, regula aurie are nevoie de un scor mai mare:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  #scoruri td {
    color: white;
  }

  /* show */
  #scoruri .castigator td {
    color: gold;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr class="castigator"><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

Un id, o clasă și un tag: asta e mai mult decât un id și un tag. Acum rândul Anei e auriu.

## Strică-l intenționat

Fă selectorul mult mai specific decât e nevoie: `body #scoruri tbody tr.castigator td`. Merge. Dar data viitoare când vrei să schimbi celula unui câștigător, vei avea nevoie de un selector și mai lung ca să câștigi. Ține selectorii cât mai scurți: doar cât să câștige.

---

## Misiune: Anulat, cu roșu

**Ce vei vedea**: rândul lui SL-104, zborul anulat, își arată cuvintele într-un roșu deschis. Celelalte zboruri își păstrează culoarea.

Zborul anulat ar trebui să iasă în evidență în tabel. Dar celulele tabelului zborurilor au deja o regulă cu un id în ea.

- Celulele tabelului zborurilor primesc o culoare a textului aleasă de tine, din regula ta `#flights td`.
- Rândul zborului anulat are clasa `cancelled`. Lecțiile următoare folosesc numele ăsta.
- Celulele lui au o culoare a textului pe care celulele celorlalte zboruri nu o au.

Ține minte: o clasă singură nu poate câștiga în fața unui id.
