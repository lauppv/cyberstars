Un referat are un titlu sus, un antet, textul principal și un subsol în josul paginii. Tabelele lungi se construiesc la fel, pe părți. Atunci browserul și cititoarele de ecran știu care parte e care.

## Un titlu: `<caption>`

```html preview
<table>
  <!-- show -->
  <caption>Scorurile clubului, martie</caption>
  <!-- /show -->
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

`<caption>` e titlul tabelului. Vine primul, imediat după `<table>`, iar browserul îl arată centrat deasupra tabelului. Un cititor de ecran îl citește primul, așa că ascultătorul știe despre ce e tabelul înainte să înceapă numerele.

## Trei secțiuni

```html preview
<table>
  <caption>Scorurile clubului, martie</caption>
  <thead>
    <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>12</td></tr>
    <tr><td>Mihai</td><td>9</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>21</td></tr>
  </tfoot>
</table>
```

- `<thead>`: rândurile de antet, cu etichetele;
- `<tbody>`: corpul, cu rândurile de date;
- `<tfoot>`: subsolul, pentru totaluri sau o notă.

Pe ecran arată ca niște rânduri obișnuite. Dar cu secțiunile astea, CSS-ul poate stiliza fiecare parte, iar JavaScript poate găsi doar rândurile de date: „fiecare rând din `tbody`”. Când tipărești un tabel lung, browserul poate arăta `thead`-ul din nou pe fiecare pagină.

## Strică-l intenționat

Pune titlul la sfârșitul tabelului, după `</tbody>`. Unele browsere îl pot arăta tot sus, dar HTML-ul e greșit, iar un cititor de ecran îl poate citi ultimul, după toate numerele. Titlul vine mereu primul.

---

## Misiune: Secțiuni

**Ce vei vedea**: un titlu deasupra tabelului, de genul `Departures today`. Apoi etichetele, cele cinci zboruri și un ultim rând cu o notă de genul `All times in station time`.

Tabelul zborurilor are nevoie de un titlu și de secțiunile lui.

- `#flights` are un caption, ca titlu.
- Rândul lui de antet stă într-un `<thead>`.
- Cele cinci zboruri stau într-un `<tbody>`.
- Un ultim rând, cu o notă scrisă de tine, stă într-un `<tfoot>`.
