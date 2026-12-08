Într-o bucătărie, un om poate calcula câte ouă trebuie la un tort pentru 12 invitați, iar altul îl coace. Să calculezi ceva și să faci ceva sunt două treburi diferite. Funcțiile sunt mai clare când fiecare face una dintre ele.

## Două feluri de funcții

O funcție care **face** ceva schimbă pagina sau scrie în consolă și nu dă nimic înapoi:

```js
function arataTotal(total) {
  document.querySelector("#total").textContent = `Total: ${total}`;
}
```

O funcție care **calculează** ceva dă înapoi un răspuns și nu schimbă nimic:

```js
function aduna(preturi) {
  let total = 0;
  for (const pret of preturi) {
    total = total + pret;
  }
  return total;
}
```

Apoi lucrează împreună:

```js
arataTotal(aduna([2, 3, 1.5]));
```

`aduna` calculează 6,5, iar `arataTotal` îl pune pe pagină.

## De ce să le ții separat?

Pentru că un răspuns îl poți folosi în mai multe locuri. `aduna` își poate da răspunsul paginii **și** consolei, sau unui alt calcul, cum e o medie:

```js
const preturi = [2, 3, 1.5];
console.log("Medie:", aduna(preturi) / preturi.length);
```

Dacă `aduna` ar scrie și pe pagină, folosind-o aici ai schimba pagina de fiecare dată. O funcție care doar calculează poate fi apelată oriunde, de câte ori vrei, fără surprize.

Un test bun: poți spune ce face funcția fără „și”? „Adună prețurile” e o treabă. „Adună prețurile și le arată” sunt două treburi.

## Strică-l intenționat

Fă-o pe `aduna` să arate ea însăși totalul și să nu dea nimic înapoi. Acum `aduna(preturi) / preturi.length` e `undefined / 3`: `NaN`. Funcția a arătat totalul, dar n-a avut niciun răspuns de dat înapoi.

---

## Misiune: O medie

**Ce vei vedea**: pagina arată `Crew hours this week: 61`, ca înainte. Consola arată rândul ăsta, pe lângă celelalte:

```text
Average hours per crew member: 15.25
```

Orele echipajului sunt adunate pentru `#hours-total`. Acum consola vrea și media pentru fiecare membru al echipajului, din aceeași sumă.

- O funcție dă înapoi suma orelor de pe carduri.
- Funcția asta nu schimbă nimic pe pagină.
- `#hours-total` arată suma, ca înainte.
- Consola arată `Average hours per crew member: `, apoi suma împărțită la numărul de carduri.
