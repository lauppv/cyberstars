Vrei să-ți sortezi pozele cu clasa după cine e mai înalt, dar albumul e în ordinea în care au fost făcute și îți place așa. Așa că faci copii ale pozelor și sortezi copiile. Albumul rămâne cum era.

## `sort` schimbă chiar lista

Știi `sort` de la orarul zborurilor. Dar s-ar putea să nu fi văzut asta: nu face o listă nouă. **Mută elementele aceleiași liste**, iar tot ce o folosește vede noua ordine.

```js
const elevi = ["Mihai", "Ioana", "Ana"];
const sortati = elevi.sort();

console.log(sortati);
console.log(elevi);
```

```text
["Ana", "Ioana", "Mihai"]
["Ana", "Ioana", "Mihai"]
```

Amândouă sunt sortate: `sortati` și `elevi` sunt aceeași listă.

## `...`: împrăștii o listă

Trei puncte înaintea unei liste, în paranteze pătrate, îi **împrăștie** elementele într-o listă nouă:

```js
const copie = [...elevi];
```

`copie` e o listă nouă cu aceleași elemente. Sorteaz-o, iar `elevi` își păstrează ordinea:

```js
const sortati = [...elevi].sort();
```

Împrăștierea poate și să unească liste, sau să adauge elemente în jurul lor:

```js
const dimineata = ["Mihai", "Ioana"];
const dupaAmiaza = ["Ana"];
const toti = [...dimineata, ...dupaAmiaza, "Dan"];
```

`toti` e `["Mihai", "Ioana", "Ana", "Dan"]`, iar `dimineata` și `dupaAmiaza` nu s-au schimbat.

## Strică-l intenționat

Scoate punctele: `const sortati = elevi.sort();`. Lista pe care voiai s-o sortezi e sortată, dar la fel e și prima. Așa că tot ce arăta prima ordine arată acum ordinea sortată. Apoi scrie `[elevi]` fără puncte: primești o listă cu un singur element, toată lista, iar sortarea ei nu face nimic.

---

## Misiune: Cele mai mari echipaje

**Ce vei vedea**: sub lista `ships`, un titlu ca „Biggest crews”, apoi o listă numerotată:

```text
1. Silver Gull, 7 crew
2. Comet Runner, 6 crew
3. Red Horizon, 5 crew
```

Cardurile merg în continuare Aurora, Comet Runner, Lunar Ferry, Red Horizon, Silver Gull.

Sub cardurile navelor, echipajul vrea cele trei nave cu cei mai mulți oameni la bord, cea mai mare prima. Cardurile ar trebui să rămână în ordinea API-ului, cele mai apropiate întâi.

- După lista `ships`, adaugă o listă numerotată cu id-ul `biggest-crews`.
- `loadShips` sortează o copie a navelor după echipaj, cea mai mare prima.
- Le pune pe primele trei în `#biggest-crews`, fiecare ca numele, `, `, echipajul, apoi ` crew`.
- Cardurile păstrează ordinea API-ului.
