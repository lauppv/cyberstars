„Dă-i fiecărui invitat o felie de tort.” Nu numeri invitații înainte și nu le dai numere. Doar treci pe la ei, unul după altul. Cele mai multe bucle peste o listă sunt așa. Nu ai nevoie de index, ci doar de fiecare element.

## `for...of`

```js
const jocuri = ["sah", "carti", "darts"];
for (const joc of jocuri) {
  console.log(joc);
}
```

```text
sah
carti
darts
```

Citește-o ca pe o propoziție: „pentru fiecare `joc` din `jocuri`, fă asta”. La fiecare tură, `joc` e următorul element din array, de la primul la ultimul. Fără contor, fără `length`, fără `[i]`.

Numele `joc` îl alegi tu. E `const`, pentru că elementul nu se schimbă în timpul unei ture. Următoarea tură primește un element nou.

## Peste elementele de pe pagină

Merge și cu ce dă `querySelectorAll`:

```js
for (const membru of document.querySelectorAll("#membri li")) {
  console.log(membru.textContent);
}
```

## `for` sau `for...of`?

- Ca să vizitezi fiecare element, în ordine: `for...of`. E mai scurtă și nu poți greși indexurile.
- Când ai nevoie de indexul însuși, vrei să numeri invers sau să sari peste elemente: bucla `for` cu contor.

## Strică-l intenționat

Scrie `in` în loc de `of`:

```js
for (const joc in jocuri) {
  console.log(joc);
}
```

```text
0
1
2
```

Primești indexurile, nu jocurile! Există și `for...in`, dar e pentru altceva. Pentru elementele unei liste, e mereu `of`.

---

## Misiune: Meseriile de la bord

**Ce vei vedea**: când se deschide `crew.html`, consola arată câte un rând pentru fiecare card, pe lângă celelalte rânduri. De exemplu:

```text
Job: Commander
Job: Engineer
Job: Pilot
Job: Botanist
```

Consola înșiră fiecare meserie de pe cardurile echipajului.

- Pentru fiecare meserie de pe carduri, cele din `.role`, consola arată `Job: ` și meseria aceea.
- Bucla e un `for...of`.
- Meseriile vin din pagină, așa că un card nou primește și el rândul lui.
