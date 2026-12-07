Un orar de școală e o grilă: zilele sus, orele pe margine și câte o materie în fiecare căsuță. Îl citești de-a lungul unui rând sau în jos pe o coloană. Listele nu pot face asta. Unele informații au sens doar în rânduri și coloane. Asta e un **tabel**.

## `<table>`, `<tr>`, `<td>`

Un tabel îl construiești rând cu rând:

```html preview
<table>
  <tr>
    <td>Luni</td>
    <td>Matematica</td>
    <td>Desen</td>
  </tr>
  <tr>
    <td>Marti</td>
    <td>Istorie</td>
    <td>Muzica</td>
  </tr>
</table>
```

- `<table>` ține tot tabelul;
- `<tr>` e un **rând** al tabelului (table row);
- `<td>` e o **celulă** din rândul acela, de la „table data”.

Browserul pune singur celulele în coloane: prima celulă din fiecare rând merge în prima coloană și așa mai departe. Fiecare rând ar trebui să aibă același număr de celule.

## Strică-l intenționat

Lasă deoparte `<tr>`-urile:

```html preview
<table>
  <td>Luni</td>
  <td>Matematica</td>
  <td>Marti</td>
  <td>Istorie</td>
</table>
```

Toate cele patru celule stau pe un singur rând lung. Browserul începe un rând nou doar unde începi tu un `<tr>` nou. Acum uită o celulă dintr-un rând: rândul acela e mai scurt, iar ultima lui coloană rămâne goală.

---

## Misiune: Orarul zborurilor

**Ce vei vedea**: o pagină nouă, `schedule.html`, pe albastrul de noapte al site-ului. Arată un titlu și cele cinci zboruri într-o grilă, câte un zbor pe fiecare rând.

Stația primește o a treia pagină: orarul zborurilor. Zborurile de azi sunt:

```text
SL-101   Moon Base        08:30   Boarding
SL-102   Mars Relay       09:45   On time
SL-103   Europa Outpost   07:15   Delayed
SL-104   Lunar Gateway    11:00   Cancelled
SL-105   Orbital Yard     10:20   On time
```

- `schedule.html` e o pagină întreagă: în engleză, poate arăta orice literă și are un nume pentru tab-ul ei.
- Are un titlu cel mai mare și folosește `style.css`-ul site-ului.
- Are un tabel cu id-ul `flights`.
- Tabelul are câte un rând pentru fiecare zbor, în ordinea asta.
- Fiecare rând are câte o celulă pentru fiecare dintre cele patru coloane.
- Meniul fiecărei pagini are un al treilea link, spre `schedule.html`.
