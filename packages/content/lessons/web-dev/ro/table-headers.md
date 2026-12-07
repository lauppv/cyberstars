Uită-te din nou la orar. Sus scrie Luni, Marți, Miercuri. Astea nu sunt ore. Sunt etichete care spun ce e fiecare coloană. Fără ele, ar trebui să ghicești ce coloană e ce zi.

## `<th>`: o celulă de antet

O celulă care **etichetează** o coloană e un `<th>`, un antet de tabel (table header), nu un `<td>`:

```html preview
<table>
  <tr>
    <th scope="col">Ziua</th>
    <th scope="col">Prima ora</th>
  </tr>
  <tr>
    <td>Luni</td>
    <td>Matematica</td>
  </tr>
</table>
```

Browserul arată celulele de antet îngroșat și centrat. Mai important, un cititor de ecran știe acum că „Matematica” e „Prima ora”. Poate citi eticheta împreună cu fiecare celulă.

`scope="col"` spune că antetul e eticheta unei **coloane**. Un antet la începutul unui rând, eticheta întregului rând, ar fi `scope="row"`.

## Tabelele sunt pentru date

Un tabel e pentru informații care chiar au rânduri și coloane: un orar, scoruri, prețuri. Demult, oamenii foloseau tabele ca să așeze pagini întregi, cu un meniu într-o celulă și textul în alta. Nu face asta. Cititoarele de ecran o citesc ca pe o grilă de date și e foarte greu de folosit pe telefon. Așezarea lucrurilor în pagină e treaba CSS-ului.

## Strică-l intenționat

Fă rândul de antet cu `<td>` și `<strong>`:

```html preview
<table>
<!-- show -->
<tr>
  <td><strong>Ziua</strong></td>
  <td><strong>Prima ora</strong></td>
</tr>
<!-- /show -->
<tr>
  <td>Luni</td>
  <td>Matematica</td>
</tr>
</table>
```

Arată aproape la fel. Dar pentru un cititor de ecran e doar încă un rând de date, iar nicio celulă de sub el nu are etichetă. Cum arată nu e același lucru cu ce înseamnă: o etichetă e un `<th>`.

---

## Misiune: Coloane cu etichete

**Ce vei vedea**: tabelul începe cu un rând de patru etichete îngroșate:

```text
Flight   Destination   Departs   Status
```

Tabelul zborurilor are patru coloane, dar nimic nu spune ce sunt.

- Primul rând din `#flights` ține patru celule de antet, `<th>`, câte una pentru fiecare coloană.
- Ele spun Flight, Destination, Departs și Status.
- Fiecare spune că e eticheta unei coloane.
