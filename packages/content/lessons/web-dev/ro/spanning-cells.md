Pe un orar, o oră dublă ocupă două căsuțe la rând, unite într-una. Iar o notă de jos, de genul „vineri școala se închide la 15:00”, trece peste toate coloanele. Celulele unui tabel pot crește așa.

## `colspan`: peste coloane

```html preview
<style>
  td {
    border: 1px solid gray;
  }
</style>
<table>
  <tr><td>Luni</td><td>Matematica</td><td>Desen</td></tr>
  <tr><td>Vineri</td><td>Muzica</td><td>Sport</td></tr>
<!-- show -->
<tfoot>
  <tr>
    <td colspan="3">Vineri scoala se inchide la 15:00</td>
  </tr>
</tfoot>
<!-- /show -->
</table>
```

`colspan="3"` face celula lată de trei coloane. Acum un rând dintr-un tabel cu 3 coloane are nevoie doar de celula asta.

## `rowspan`: în jos, peste rânduri

```html preview
<style>
  td {
    border: 1px solid gray;
  }
</style>
<table>
<!-- show -->
<tr>
  <td rowspan="2">Luni</td>
  <td>Matematica</td>
</tr>
<tr>
  <td>Desen</td>
</tr>
<!-- /show -->
</table>
```

`rowspan="2"` face „Luni” înalt de două rânduri. Al doilea rând are cu o celulă mai puțin: Luni ocupă deja locul din stânga lui.

## Numără celulele

Când unești celule, trebuie să numeri. Fiecare rând trebuie să adune în continuare același număr de coloane. O celulă cu `colspan="3"` contează cât trei. O celulă cu `rowspan="2"` ocupă un loc și în rândul de sub ea, așa că rândul acela are cu un `td` mai puțin.

## Strică-l intenționat

Păstrează celula în plus în al doilea rând:

```html preview
<style>
  td {
    border: 1px solid gray;
  }
</style>
<table>
<!-- show -->
<tr>
  <td rowspan="2">Luni</td>
  <td>Matematica</td>
</tr>
<tr>
  <td>Desen</td>
  <td>Muzica</td>
</tr>
<!-- /show -->
</table>
```

„Muzica” iese într-o coloană nouă, în dreapta, dincolo de marginea tabelului. Al doilea rând are o celulă în plus, pentru că Luni era deja pe primul lui loc.

---

## Misiune: Subsolul și docurile

**Ce vei vedea**: nota din subsolul tabelului trece peste toate cele patru coloane. Sub zboruri, o parte Docking Bays arată:

```text
Bay     Time    Ship
Bay 1   08:00   Kestrel
        13:00   Heron
Bay 2   10:30   Albatross
```

Nota tabelului zborurilor ar trebui să treacă peste tot tabelul. Iar pagina orarului primește un al doilea tabel, pentru docurile de andocare. Un doc are azi două nave.

- Nota din subsol e o singură celulă, lată cât cele patru coloane.
- Adaugă o parte numită Docking Bays, cu un titlu cu un nivel sub titlul paginii.
- Sub ea, adaugă un tabel cu id-ul `bays`.
- Tabelul are un rând de antet cu Bay, Time și Ship, apoi câte un rând pentru fiecare navă.
- Celula pentru Bay 1 coboară peste rândurile celor două nave ale lui.

O celulă care coboară peste două rânduri ocupă un loc și în rândul de sub ea.
