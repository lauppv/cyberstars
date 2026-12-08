Cauți un loc liber în autobuz. Mergi prin autobuz și te așezi pe primul loc liber pe care îl vezi. Nu verifici fiecare loc și nu numeri câte sunt libere: unul ajunge. `find` caută la fel printr-un array.

## `filter` le păstrează pe toate

`filter` dă un array cu fiecare element care se potrivește:

```js
const locuri = [
  { numar: 1, liber: false },
  { numar: 2, liber: true },
  { numar: 3, liber: false },
  { numar: 4, liber: true },
];

console.log(locuri.filter((loc) => loc.liber));
```

```text
[{numar: 2, liber: true}, {numar: 4, liber: true}]
```

Dar tu ai nevoie de un singur loc.

## `find`: primul

`find` primește același fel de întrebare și dă **primul** element care se potrivește. Nu un array: elementul în sine:

```js
const loc = locuri.find((loc) => loc.liber);

console.log(loc);
console.log(`Stai pe locul ${loc.numar}`);
```

```text
{numar: 2, liber: true}
Stai pe locul 2
```

`find` se oprește la locul 2. Nu se uită niciodată la locul 4, deși și el e liber.

## Când nu se potrivește nimic

Într-un autobuz plin, niciun loc nu e liber. Atunci `find` dă `undefined`, adică „nimic”:

```js
const autobuzPlin = [
  { numar: 1, liber: false },
  { numar: 2, liber: false },
];
const loc = autobuzPlin.find((loc) => loc.liber);

console.log(loc);
```

```text
undefined
```

`undefined` contează ca fals într-un `if`, iar un obiect contează ca adevărat. Așa că un `if` sau un ternar le poate deosebi:

```js
console.log(loc ? `Stai pe locul ${loc.numar}` : "Niciun loc liber, stai in picioare");
```

```text
Niciun loc liber, stai in picioare
```

## Strică-l intenționat

Lasă deoparte verificarea, în autobuzul plin:

```js
console.log(`Stai pe locul ${loc.numar}`);
```

```text
TypeError: Cannot read properties of undefined (reading 'numar')
```

Consola o spune clar: ai cerut `numar`, dar `loc` e `undefined`, iar nimicul n-are proprietăți. Scriptul se oprește la rândul ăla, așa că nici ce e după el nu mai rulează. Când `find` s-ar putea să nu găsească nimic, verifică înainte să folosești ce îți dă.

---

## Misiune: Ce umpli întâi

**Ce vei vedea**: sub medie, pagina de bord spune:

```text
Refill first: Oxygen
```

Când nicio rezervă nu e pe terminate, spune:

```text
Nothing to refill
```

Echipajul umple din nou rezervele în ordinea din tabel. Pagina de bord ar trebui să spună cu care să înceapă.

- Sub `#supplies-average`, adaugă un paragraf cu id-ul `first-refill`.
- Spune `Refill first: `, apoi numele primei rezerve din tabel, de sus în jos, al cărei nivel e sub 25.
- Când nicio rezervă nu e sub 25, spune `Nothing to refill`.
- Apoi pagina nu arată nicio eroare.

`find` dă o rezervă sau `undefined`.
