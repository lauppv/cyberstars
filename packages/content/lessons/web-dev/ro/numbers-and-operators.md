Un calculator face socotelile în locul tău. Scrii `12 × 4` și îți spune 48. JavaScript poate fi și el calculatorul tău, și încă unul mai bun. Poate face socoteala cu valori pe care le ține sub nume și poate folosi răspunsul pe pagină.

## Cele patru operații

```js
console.log(12 + 4);
console.log(12 - 4);
console.log(12 * 4);
console.log(12 / 4);
```

```text
16
8
48
3
```

- `+` adună, iar `-` scade;
- `*` înmulțește: nu există tasta ×, așa că e o steluță;
- `/` împarte.

Merg și cu nume:

```js
const pizze = 3;
const feliiPeBucata = 8;
const felii = pizze * feliiPeBucata;
console.log(felii);
```

```text
24
```

Ca la matematică, `*` și `/` vin înaintea lui `+` și `-`: `2 + 3 * 4` e 14, nu 20. Parantezele vin primele: `(2 + 3) * 4` e 20.

## `%`: ce rămâne

Aici `%` nu e procent. Îți dă **restul** unei împărțiri: ce rămâne după ce împarți de câte ori se poate întreg.

```js
console.log(25 % 8);
```

```text
1
```

25 de felii pentru 8 oameni: câte 3 fiecăruia fac 24 și rămâne o felie. `%` spune 1.

E util pentru tot ce se învârte în cerc: orele pe un ceas, zilele unei săptămâni.

## Strică-l intenționat

Adună un număr care e de fapt un string:

```js
const felii = "24";
console.log(felii + 1);
```

```text
241
```

Nu 25! Cu un string pe una dintre părți, `+` lipește, nu adună. Numerele cu care faci calcule trebuie să fie numere, fără ghilimele. (`*`, `-` și `/` ar merge totuși, așa că greșeala e mai greu de văzut.)

---

## Misiune: Cât ține oxigenul

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Oxygen lasts 140 hours
Hours past the last full day: 20
```

`crew.js` ține numărul buteliilor de oxigen, 7, și cât ține fiecare, 20 de ore. Calculează cât țin împreună.

- Consola arată `Oxygen lasts 140 hours`.
- 140 e calculat din cele două nume.
- Consola arată `Hours past the last full day: 20`: ce rămâne din orele astea după ce scoți fiecare zi întreagă de 24 de ore.
