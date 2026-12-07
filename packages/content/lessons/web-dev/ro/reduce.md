Îți golești buzunarele într-o pușculiță, câte o monedă pe rând. Înainte de prima monedă, în pușculiță e 0. Fiecare monedă se adaugă la ce e deja înăuntru. La final, multe monede au devenit un singur număr: cât ai strâns. `reduce` face la fel dintr-un array o singură valoare.

## Aduni cu o buclă

Știi să aduni un array într-o buclă. O variabilă pornește de la 0, iar fiecare element se adaugă la ea:

```js
const monede = [2, 5, 1, 10];
let economisit = 0;
for (const moneda of monede) {
  economisit = economisit + moneda;
}
console.log(economisit);
```

```text
18
```

## `reduce`

`reduce` face bucla asta pentru tine. Primește două lucruri: o funcție și valoarea de la care pornește:

```js
const monede = [2, 5, 1, 10];
const economisit = monede.reduce((total, moneda) => total + moneda, 0);

console.log(economisit);
```

```text
18
```

Funcția primește doi parametri: ce s-a adunat până acum, `total`, și elementul următor, `moneda`. Ce dă înapoi devine noul `total` pentru elementul următor. Pas cu pas:

```text
total 0,  moneda 2   ->  2
total 2,  moneda 5   ->  7
total 7,  moneda 1   ->  8
total 8,  moneda 10  ->  18
```

După ultimul element, `reduce` dă înapoi ultimul total: 18. `0` de la finalul rândului e locul de unde pornește `total`, ca `let economisit = 0` din buclă.

## Aduni obiecte

Cu un array de obiecte, funcția scoate numărul din fiecare:

```js
const pranz = [
  { mancare: "sandvis", pret: 4 },
  { mancare: "suc", pret: 2 },
  { mancare: "mar", pret: 1 },
];
const nota = pranz.reduce((total, produs) => total + produs.pret, 0);

console.log(`De plata: ${nota}`);
console.log(`Pret mediu: ${nota / pranz.length}`);
```

```text
De plata: 7
Pret mediu: 2.3333333333333335
```

O medie e totalul împărțit la câte sunt. Ca s-o arăți frumos, rotunjește-o cu `Math.round`, din Crew Directory.

## Strică-l intenționat

Uită punctul de pornire, `0`, la obiecte:

```js
const nota = pranz.reduce((total, produs) => total + produs.pret);
console.log(nota);
```

```text
[object Object]21
```

Fără punct de pornire, `reduce` pornește de la **primul element**: tot obiectul cu sandvișul. JavaScript nu poate aduna un număr la un obiect, așa că le transformă pe amândouă în texte, iar rezultatul n-are niciun sens. Dă-i mereu lui `reduce` punctul de pornire: `0` pentru o sumă.

---

## Misiune: Nivelul mediu

**Ce vei vedea**: sub `#low-supplies`, pagina de bord spune:

```text
Supplies at 50% on average
```

Sub rezervele pe terminate, echipajul vrea un singur număr pentru toate: cât de pline sunt rezervele, în medie.

- Sub `#low-supplies`, adaugă un paragraf cu id-ul `supplies-average`.
- Spune `Supplies at `, apoi nivelul mediu al tuturor rezervelor din tabel, rotunjit la un număr întreg, apoi `% on average`.
- Media e totalul nivelurilor, împărțit la câte rezerve sunt.

`reduce` are nevoie de punctul de pornire, după funcție.
