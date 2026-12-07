Un prieten se mută, așa că îi schimbi adresa în contacte. Mai târziu îi adaugi noul număr de telefon, care nu era acolo înainte. Un obiect se poate schimba așa: proprietățile primesc valori noi și se adaugă proprietăți noi.

## Cum schimbi o proprietate

```js
const prieten = { nume: "Ana", oras: "Cluj" };
prieten.oras = "Iasi";
console.log(prieten.oras);
```

```text
Iasi
```

Un punct, proprietatea, `=` și valoarea nouă. E ca o variabilă `let`, dar în obiect.

Obiectul e `const` și totuși s-a schimbat? Da. Ca la array-uri, `const` înseamnă că numele arată mereu spre **același** obiect. Ce e în el se poate schimba.

## Cum adaugi o proprietate

Dă o valoare unei proprietăți care încă nu există și ea se adaugă:

```js
prieten.telefon = "0722 123 456";
console.log(prieten);
```

```text
{nume: "Ana", oras: "Iasi", telefon: "0722 123 456"}
```

## Cum folosești valoarea veche

Ca la variabile, valoarea nouă poate veni din cea veche:

```js
const jucator = { nume: "Mihai", puncte: 10 };
jucator.puncte = jucator.puncte + 5;
console.log(jucator.puncte);
```

```text
15
```

## Strică-l intenționat

Scrie altfel numele proprietății când o schimbi:

```js
prieten.Ors = "Iasi";
```

Nicio eroare. `prieten.oras` e tot „Cluj”, iar obiectul are acum o proprietate nouă, `Ors`. JavaScript nu are cum să știe că te refereai la `oras`. Scrie tot obiectul în consolă ca să vezi ce e de fapt în el.

---

## Misiune: O schimbare de plan

**Ce vei vedea**: când se deschide `schedule.html`, consola arată rândurile astea după rândul cu următorul zbor:

```text
New time: 10:05
Gate: 3
```

Următorul zbor pleacă mai târziu și primește o poartă.

- `departs` al următorului zbor se schimbă în `10:05`.
- Consola arată `New time: 10:05`, citit din obiect.
- Obiectul primește o proprietate nouă, `gate`, cu numărul `3`.
- Consola arată `Gate: 3`, citit din obiect.
