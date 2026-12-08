Când sortezi o listă în script, ce văd vizitatorii nu se schimbă. Tabelul de pe pagină își păstrează ordinea veche. Ca să pui pagina însăși într-o ordine nouă, scriptul trebuie să mute rândurile.

## `append` mută un element

Ai folosit `append` ca să adaugi un element nou la sfârșitul altuia. Dacă elementul e deja pe pagină, `append` nu-l copiază: îl **mută** la sfârșit.

```js
const lista = document.querySelector("#jocuri");
const primul = lista.querySelector("li");
lista.append(primul);
```

Primul joc sare la sfârșitul listei. Nu se copiază nimic și nu se pierde nimic.

## Rânduri într-o ordine nouă

Deci, ca să schimbi ordinea unui tabel: sortezi rândurile, apoi adaugi cu `append` fiecare rând, în ordinea nouă, în corpul tabelului:

```js
function dupaPuncte(a, b) {
  return Number(b.querySelector(".puncte").textContent) - Number(a.querySelector(".puncte").textContent);
}

const corp = document.querySelector("#scoruri tbody");
const randuri = Array.from(corp.querySelectorAll("tr"));
randuri.sort(dupaPuncte);
for (const rand of randuri) {
  corp.append(rand);
}
```

Pas cu pas:

- `Array.from(...)` transformă ce dă `querySelectorAll` într-un array adevărat, pentru că doar array-urile adevărate au `sort`;
- rândurile sunt sortate cu un comparator care citește celula fiecărui rând;
- fiecare rând, în ordinea nouă, e adăugat în corp. Primul merge la sfârșit, apoi al doilea după el și așa mai departe. Când se termină bucla, sunt în ordinea sortată.

## La un click

Pune totul într-o funcție și dă-i-o unui buton, iar vizitatorii pot sorta singuri tabelul.

## Strică-l intenționat

Uită `Array.from`:

```js
const randuri = corp.querySelectorAll("tr");
randuri.sort(dupaPuncte);
```

```text
TypeError: randuri.sort is not a function
```

Ce dă `querySelectorAll` arată ca un array, cu `length` și indexuri. Dar nu e unul, așa că nu are `sort`. `Array.from` îl face array.

---

## Misiune: Sortează după oră

**Ce vei vedea**: deasupra tabelului zborurilor, un buton spune `Sort by time`. Un click pune rândurile din corpul tabelului în ordinea plecării, de la cea mai devreme: SL-103, SL-101, SL-102, SL-105, SL-104.

Pasagerii vor să vadă zborurile în ordinea în care pleacă.

- Adaugă un buton cu id-ul `sort-by-time`.
- Butonul spune `Sort by time`.
- Un click pune rândurile din corpul tabelului zborurilor în ordinea orei de plecare, de la cea mai devreme.
- Se mută rândurile însele: nu se copiază nimic și fiecare rând își păstrează clasele.
