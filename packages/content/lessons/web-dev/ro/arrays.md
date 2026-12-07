O listă de cumpărături nu e un singur lucru. E lapte, pâine și mere, unul după altul. Ai putea ține fiecare în variabila lui, `produs1`, `produs2`, `produs3`... dar dacă lista are 30 de lucruri? JavaScript are o singură valoare care ține o listă întreagă: un **array**.

## Cum faci un array

Un array îl scrii între paranteze pătrate, cu virgule între valori:

```js
const cumparaturi = ["lapte", "paine", "mere"];
console.log(cumparaturi);
```

```text
["lapte", "paine", "mere"]
```

Un nume, trei valori, în ordine. Un array poate ține și numere, sau un amestec: `[3, 7, 12]`.

## Cum citești un element: indexul lui

Fiecare element are un număr pentru locul lui, numit **index**. Și aici e surpriza: numărătoarea începe de la **0**:

```js
console.log(cumparaturi[0]);
console.log(cumparaturi[1]);
console.log(cumparaturi[2]);
```

```text
lapte
paine
mere
```

`cumparaturi[0]` e primul element, iar `cumparaturi[1]` e al doilea. Gândește-te la un bloc: parterul e ca etajul 0, iar etajul 1 e unul mai sus.

## Numărul de elemente

La fel ca un string, un array are `length`:

```js
console.log(cumparaturi.length);
```

```text
3
```

Deci **ultimul** element e mereu la `length - 1`: aici, `cumparaturi[2]`. Numărătoarea începe de la 0, așa că ultimul index e cu unu mai mic decât numărul de elemente.

## Strică-l intenționat

Cere elementul de la indexul egal cu lungimea:

```js
console.log(cumparaturi[3]);
```

```text
undefined
```

Nu există un al patrulea element. `undefined` e cuvântul JavaScript pentru „nu e nimic acolo”. Când îl primești, verifică-ți indexul: de obicei e cu unu prea mare.

---

## Misiune: Turele

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
First shift: Morning
Last shift: Night
```

Stația are trei ture pe zi: Morning, Day și Night, în ordinea asta.

- În `crew.js`, cele trei ture sunt păstrate într-un singur array, în ordinea asta.
- Consola arată `First shift: Morning`.
- Consola arată `Last shift: Night`.
- Fiecare tură e citită din array după indexul ei.
