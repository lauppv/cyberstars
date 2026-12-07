Un contact din telefonul tău nu e o singură valoare. E un nume, un număr și o zi de naștere, toate despre același om. Ai putea ține fiecare în variabila lui, dar ele merg împreună. JavaScript ține lucrurile care merg împreună într-un **obiect**.

## Cum faci un obiect

Un obiect îl scrii între acolade, cu un **nume** și o **valoare** pentru fiecare bucată și virgule între ele:

```js
const prieten = {
  nume: "Ana",
  varsta: 13,
  oras: "Cluj",
};
```

Fiecare pereche `nume: valoare` e o **proprietate**. Numele nu au ghilimele. Valorile pot fi orice valori vrei: stringuri, numere, booleeni.

## Cum citești o proprietate

Scrie un punct, apoi numele proprietății:

```js
console.log(prieten.nume);
console.log(`${prieten.nume} are ${prieten.varsta} ani`);
```

```text
Ana
Ana are 13 ani
```

Ai mai folosit puncte așa: `nume.length`, `element.textContent`. Și un string și un element sunt obiecte, cu proprietățile lor.

## Cum îl scrii întreg în consolă

```js
console.log(prieten);
```

```text
{nume: "Ana", varsta: 13, oras: "Cluj"}
```

## Strică-l intenționat

Cere o proprietate care nu există:

```js
console.log(prieten.telefon);
```

```text
undefined
```

Nicio eroare, doar `undefined`: „nu e nimic acolo”. O greșeală de scriere în numele unei proprietăți dă același `undefined`, iar asta poate fi greu de văzut. Verifică cum l-ai scris.

---

## Misiune: Următorul zbor

**Ce vei vedea**: când se deschide `schedule.html`, consola arată:

```text
Next flight: SL-102 to Mars Relay at 09:45
```

Scriptul orarului ține detaliile următorului zbor împreună, într-un singur obiect.

- În `schedule.js`, un obiect ține `code`, `destination` și `departs` ale zborului.
- Valorile lor sunt `SL-102`, `Mars Relay` și `09:45`.
- Consola arată `Next flight: SL-102 to Mars Relay at 09:45`.
- Scriptul citește rândul ăsta din proprietățile obiectului.
