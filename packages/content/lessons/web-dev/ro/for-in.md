Un carnet de note are un rând pentru fiecare materie: matematică, o notă; engleză, o notă; desen, o notă. Ca să-l citești familiei, mergi prin carnet câte un rând pe rând: materia, apoi nota ei. Un obiect e ca un carnet, iar `for...in` îl citește rând cu rând.

## Un obiect, câte o proprietate pe rând

Știi obiectele din Flight Schedule: nume, numite **chei**, fiecare cu valoarea ei. `for...in` trece prin fiecare cheie a unui obiect:

```js
const carnet = { matematica: 9, engleza: 8, desen: 10 };

for (const materie in carnet) {
  console.log(materie);
}
```

```text
matematica
engleza
desen
```

La fiecare tură, `materie` ține cheia următoare, ca text. Cheile vin în ordinea în care au fost adăugate în obiect.

## Valoarea fiecărei chei

`carnet.matematica` citește cheia numită `matematica`. Dar în buclă, numele cheii e într-o variabilă, `materie`. Ca să citești cheia al cărei nume e **în** variabilă, folosește paranteze pătrate:

```js
for (const materie in carnet) {
  console.log(`${materie}: ${carnet[materie]}`);
}
```

```text
matematica: 9
engleza: 8
desen: 10
```

`carnet[materie]` înseamnă: valoarea cheii pe care o ține `materie`. La prima tură, asta e `carnet["matematica"]`, adică 9.

Tot parantezele pătrate fac o cheie al cărei nume e într-o variabilă sau are spații în el: `carnet["ora de muzica"] = 7` adaugă o cheie numită `ora de muzica`. Așa construiești un obiect de pe o pagină, unde cheile vin din textul paginii.

## `for...in` sau `for...of`?

- `for...of` trece prin **elementele unui array**: `for (const fruct of fructe)`.
- `for...in` trece prin **cheile unui obiect**: `for (const materie in carnet)`.

## Strică-l intenționat

Folosește punctul cu variabila:

```js
for (const materie in carnet) {
  console.log(`${materie}: ${carnet.materie}`);
}
```

```text
matematica: undefined
engleza: undefined
desen: undefined
```

`carnet.materie` caută o cheie numită exact „materie”, iar carnetul n-are niciuna. Doar parantezele pătrate citesc ce e în variabilă.

Apoi folosește `for...of` pe obiect. Consola spune `TypeError: carnet is not iterable`. Un obiect nu e o listă de elemente, așa că `for...of` nu știe cum să treacă prin el.

---

## Misiune: Cardurile ca obiect

**Ce vei vedea**: consola arată un rând pentru fiecare card, în ordinea cardurilor:

```text
Crew on board: 6
Oxygen: 98%
Water: 1,240 litres
Next launch: Friday
Power: 87%
Days in orbit: 412
```

Lecțiile următoare vor lucra cu numerele de pe pagina de bord, așa că întâi scriptul ar trebui să le pună laolaltă într-un obiect.

- Scriptul face un obiect din carduri.
- Pentru fiecare card din `.stats`, obiectul are o cheie: titlul cardului, cu numărul cardului (`.stat-value`) ca valoare.
- Scriptul trece prin cheile obiectului.
- Pentru fiecare cheie, scrie în consolă cheia, `: ` și valoarea ei.

O cheie dintr-o variabilă are nevoie de paranteze pătrate, nu de punct.
