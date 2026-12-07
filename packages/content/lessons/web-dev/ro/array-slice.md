La școală, îi copiezi unui prieten paginile 3 și 4 dintr-o carte. Prietenul tău primește două pagini, iar cartea are în continuare toate paginile. N-a fost ruptă nicio pagină. Un array îți poate da la fel o copie cu o parte din elementele lui.

Știi `slice` pe un text, de la Boarding Form: o bucată din text, de la un loc la altul. Și array-urile au `slice`.

## `slice(start, end)`

`slice` dă un array nou cu elementele de la indexul `start` până la indexul `end`, **fără** elementul de la `end`:

```js
const cantece = ["Intro", "Soare", "Ploaie", "Noapte", "Final"];

console.log(cantece.slice(1, 3));
```

```text
["Soare", "Ploaie"]
```

Indexul 1 e Soare, iar indexul 2 e Ploaie. Indexul 3, Noapte, e locul unde se oprește, așa că Noapte nu e în el. Un fel bun de a ține minte: `end - start` e câte elemente primești. Aici, 3 - 1 = 2 cântece.

Doar cu un început, `slice` merge până la sfârșitul array-ului:

```js
console.log(cantece.slice(3));
```

```text
["Noapte", "Final"]
```

## Array-ul rămâne cum era

`slice` copiază. Nu scoate nimic:

```js
const cantece = ["Intro", "Soare", "Ploaie", "Noapte", "Final"];
const primeleDoua = cantece.slice(0, 2);

console.log(primeleDoua);
console.log(cantece.length);
```

```text
["Intro", "Soare"]
5
```

`primeleDoua` are două cântece, iar `cantece` le are în continuare pe toate cinci. E util: poți lua mai multe părți dintr-o listă, iar lista e mereu întreagă pentru următoarea.

## O buclă peste o parte

Un `slice` e un array, așa că un `for...of` trece prin el ca prin oricare altul:

```js
for (const cantec of cantece.slice(0, 2)) {
  console.log(`Acum canta: ${cantec}`);
}
```

```text
Acum canta: Intro
Acum canta: Soare
```

## Strică-l intenționat

Cere primele două cântece cu `cantece.slice(0, 1)`, gândindu-te „de la 0 la 1”. Primești doar `["Intro"]`: elementul de la `end` nu e niciodată în el. Apoi cere `cantece.slice(1, 2)`, gândindu-te „primele două”. Primești `["Soare"]`, doar al doilea cântec. Când un slice are un element prea puțin sau începe cu unul prea târziu, verifică-ți cele două numere. Începutul numără de la 0, iar sfârșitul e lăsat pe dinafară.

---

## Misiune: Cine conduce tura

**Ce vei vedea**: sub rândul comandantului, pagina de bord spune:

```text
Shift leads: Vega. Orion.
6 on duty today
```

Primele două nume de pe lista celor de serviciu conduc tura. Pagina de bord ar trebui să le numească și să numere în continuare pe toată lumea de serviciu.

- Sub `#duty-check`, adaugă un paragraf cu id-ul `shift-leads`.
- Sub el, adaugă un paragraf cu id-ul `duty-count`.
- `#shift-leads` spune `Shift leads: `, apoi primele două nume de pe lista celor de serviciu, fiecare urmat de un punct și un spațiu.
- Cu un singur nume de serviciu, îl spune doar pe acela.
- `#duty-count` spune câte nume are toată lista, apoi ` on duty today`.
