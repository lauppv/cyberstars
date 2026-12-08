Gândește-te la un borcan din bucătărie cu o etichetă pe el: „Zahăr”. Nu trebuie să ții minte ce e înăuntru, pentru că îți spune eticheta. Și când o rețetă zice „o lingură de zahăr”, știi ce borcan să deschizi.

Și programele țin valori în borcane cu etichete. O etichetă împreună cu valoarea ei e o **variabilă**.

## `const`

```js
const membri = 12;
console.log("Membri:", membri);
```

```text
Membri: 12
```

`const` face un nume, `membri`, pentru o valoare, `12`. După asta, de fiecare dată când scriptul zice `membri`, înseamnă 12. Numele îl scrii fără ghilimele. `membri` e borcanul, iar `"membri"` ar fi cuvântul „membri”.

Aici `=` nu înseamnă „este egal cu”, ca la matematică. Înseamnă „pune valoarea asta în numele acela”.

## De ce?

O valoare pe care o folosești în mai multe locuri trebuie schimbată o singură dată:

```js
const club = "Clubul de jocuri";
console.log("Bine ai venit la", club);
console.log("Multumim ca ai vizitat", club);
```

Schimbă numele clubului pe un singur rând și se schimbă ambele mesaje.

## O constantă rămâne la fel

`const` vine de la **constantă**: valoarea nu se poate schimba niciodată. Încearcă să pui altă valoare în ea și scriptul se oprește:

```js
const membri = 12;
membri = 13;
```

```text
TypeError: Assignment to constant variable.
```

Pentru valorile care se schimbă există alt cuvânt. Îl vei cunoaște în lecția următoare.

## Strică-l intenționat

Folosește numele înainte să-l faci:

```js
console.log(club);
const club = "Clubul de jocuri";
```

Primești o eroare. Scriptul citește de sus până jos, iar pe rândul 1 borcanul încă nu există. Fă întâi numele și folosește-l după.

---

## Misiune: Numerele stației

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Minutes per orbit: 92
Crew on board: 4
```

Stația are câteva numere care nu se schimbă niciodată. Păstrează-le în `crew.js`, fiecare sub un nume.

- Consola arată `Minutes per orbit: 92`.
- Consola arată `Crew on board: 4`.
- Fiecare număr e păstrat sub un nume făcut cu `const`.
- Rândul care scrie fiecare număr folosește numele lui.
