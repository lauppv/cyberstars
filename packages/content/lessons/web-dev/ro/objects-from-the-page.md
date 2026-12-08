O profesoară are o listă tipărită cu clasa. O trece într-un tabel pe calculator, câte un rând pentru fiecare elev, ca să poată calculatorul s-o sorteze și s-o numere. Tabelul tău de zboruri e pe pagină, dar pentru un script e doar o grămadă de celule cu text. Când îi transformi rândurile în obiecte, devine date cu care scriptul chiar poate lucra.

## Câte un obiect pentru fiecare rând

```js
const jucatori = [];
for (const rand of document.querySelectorAll("#scoruri tbody tr")) {
  jucatori.push({
    nume: rand.querySelector(".nume").textContent,
    puncte: Number(rand.querySelector(".puncte").textContent),
  });
}
console.log(jucatori);
```

```text
[{nume: "Ana", puncte: 12}, {nume: "Mihai", puncte: 9}]
```

Pas cu pas:

- începi cu un array gol, `[]`;
- pentru fiecare rând din corpul tabelului, faci un obiect;
- `rand.querySelector(".nume")` caută `.nume` **doar în rândul acela**. `querySelector` merge pe orice element, nu doar pe `document`;
- pui obiectul în array cu `push`.

După buclă, `jucatori` ține câte un obiect pentru fiecare rând, cu numere adevărate acolo unde pagina are numere.

## De ce?

Odată ce datele sunt în obiecte, restul scriptului nu mai trebuie să se uite niciodată în HTML: `jucatori[0].puncte`, `jucatori.length`, o buclă peste `jucatori`. În lecțiile următoare vei filtra și sorta o listă de felul ăsta.

## Strică-l intenționat

Caută celula în tot documentul, nu în rând:

```js
nume: document.querySelector(".nume").textContent,
```

Fiecare obiect primește numele din **primul** rând. `document.querySelector` găsește mereu primul `.nume` de pe pagină. Într-o buclă peste rânduri, întreabă rândul.

---

## Misiune: Tabla ca date

**Ce vei vedea**: când se deschide `schedule.html`, consola arată:

```text
Flights read: 5
Last on the board: SL-105 to Orbital Yard
```

Scriptul orarului citește tabelul zborurilor într-o listă de obiecte, câte unul pentru fiecare zbor.

- În `schedule.js`, un array numit `flights` ține câte un obiect pentru fiecare rând din corpul tabelului zborurilor.
- Fiecare obiect are `code`, `destination`, `departs` și `status` ale rândului, citite din celulele rândului acela.
- Consola arată `Flights read: `, apoi câte obiecte are array-ul.
- Consola arată `Last on the board: `, apoi codul ultimului obiect, `to` și destinația lui.
