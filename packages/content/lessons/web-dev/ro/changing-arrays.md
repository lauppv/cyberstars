O listă de cumpărături se schimbă. Îți amintești de ouă și le adaugi jos. Sau tai ultimul lucru, pentru că îl ai deja. Și array-urile se pot schimba la fel, la capătul lor.

## `push`: adaugă la sfârșit

```js
const cumparaturi = ["lapte", "paine"];
cumparaturi.push("oua");
console.log(cumparaturi);
console.log(cumparaturi.length);
```

```text
["lapte", "paine", "oua"]
3
```

`push` e o metodă, deci are paranteze, iar elementul nou intră în ele. Array-ul crește cu unu și crește și `length`-ul lui.

## `pop`: scoate-l pe ultimul

```js
const ultimul = cumparaturi.pop();
console.log(ultimul);
console.log(cumparaturi);
```

```text
oua
["lapte", "paine"]
```

`pop` scoate ultimul element din array și ți-l dă, în caz că vrei să-l folosești. Array-ul are acum cu un element mai puțin.

## Și array-urile `const` se pot schimba

Stai: `cumparaturi` e `const` și s-a schimbat? Unui `const` nu-i poți da altă valoare: nu poți scrie `cumparaturi = ["ceai"]`. Dar array-ul însuși, lista dinăuntru, tot se poate lungi și scurta. Numele arată mereu spre aceeași listă. Se schimbă doar ce e pe listă.

## Strică-l intenționat

Pune elementul în locul greșit:

```js
cumparaturi.push();
cumparaturi.push = "oua";
```

Primul rând nu adaugă nimic: la sfârșit ajunge `undefined`. Al doilea rând strică `push`-ul însuși, așa că următorul `push` dă o eroare. O metodă o **apelezi**, cu valoarea în paranteze: `cumparaturi.push("oua")`.

---

## Misiune: O tură de seară

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Shifts: 4
Cancelled: Evening
Shifts: 3
```

Stația adaugă o a patra tură, apoi se răzgândește.

- O tură `Evening` e adăugată la sfârșitul array-ului cu ture.
- Consola arată `Shifts: 4`, numărat din array.
- Apoi ultima tură e scoasă.
- Consola arată `Cancelled: Evening`, cu tura care a fost scoasă.
- Apoi consola arată `Shifts: 3`, numărat din nou.
