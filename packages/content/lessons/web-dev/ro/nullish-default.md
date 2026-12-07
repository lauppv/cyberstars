La restaurant, chelnerul te întreabă: „Ce doriți să beți?” Dacă nu spui nimic, primești apă. Dar dacă spui „nimic, mulțumesc”, ăsta e un răspuns: nu primești nicio băutură. „N-a spus nimic” și „a spus nimic” nu sunt același lucru. JavaScript are o valoare implicită care știe diferența.

## `||` intervine pentru orice valoare falsă

Știi `||` din Boarding Form: dă valoarea din stânga sau pe cea din dreapta când cea din stânga contează ca falsă:

```js
const scris = "";
console.log(scris || "Musafir");
```

```text
Musafir
```

E bine pentru un nume gol. Dar `||` înlocuiește **orice** valoare care contează ca falsă: și `""`, și `0`, și `false`:

```js
const vieti = 0;
console.log(`Vieti ramase: ${vieti || 3}`);
```

```text
Vieti ramase: 3
```

Jucătorului i-au mai rămas 0 vieți, un răspuns adevărat, iar `||` îl aruncă pentru 3.

## `??`: intervine doar pentru nimic

`??` dă valoarea din stânga, doar dacă nu e `null` sau `undefined`, cele două feluri de nimic. Atunci o dă pe cea din dreapta:

```js
const vieti = 0;
console.log(`Vieti ramase: ${vieti ?? 3}`);

let lipsa;
console.log(`Vieti ramase: ${lipsa ?? 3}`);
```

```text
Lives left: 0
Vieti ramase: 3
```

0 e o valoare, așa că rămâne. Doar `undefined` primește valoarea implicită. De asta `??` se numește valoarea implicită **nullish**: intervine doar pentru `null` sau `undefined`.

## Cu `?.`

`?.` dă `undefined` când lipsește ceva, iar `??` dă apoi valoarea de folosit în locul lui. Cele două vin des împreună:

```js
const nume = document.querySelector("#erou")?.textContent ?? "Niciun erou";
```

Și o proprietate pe care un obiect n-o are e tot `undefined`, așa că `??` îi dă o valoare implicită: `etichete[tema] ?? tema` folosește cuvintele temei când are, și numele ei dacă nu.

## Strică-l intenționat

Folosește `||` pentru vieți, ca mai sus: un jucător cu 0 vieți vede 3. Nimic nu dă greș, așa că greșeala se poate ascunde mult timp. Întreabă-te dacă `0`, `""` sau `false` ar putea fi răspunsuri adevărate. Dacă ar putea, folosește `??`.

---

## Misiune: Valori de rezervă

**Ce vei vedea**: cu un buton apăsat „High contrast” al cărui id e `theme-contrast`, pagina spune `Theme: contrast`. Fără niciun buton de mișcare apăsat, spune `Motion: full`.

Două lucruri pot încă ieși greșit pe pagina de setări. Un buton de temă adăugat mai târziu, ca „High contrast”, n-are cuvinte în obiectul `settings`, așa că pagina ar spune `Theme: undefined`. Iar când nu e apăsat niciun buton de mișcare în HTML, pagina spune `Motion: not chosen`, deși site-ul se mișcă în continuare ca de obicei.

- Când tema aleasă n-are cuvinte în obiectul `settings`, `#current-theme` arată `Theme: `, apoi numele temei.
- Temele care au cuvinte își păstrează cuvintele.
- Când nu e apăsat niciun buton de mișcare în HTML, mișcarea e `full`, iar `#current-motion` spune `Motion: full`.

`??` intervine doar pentru `null` și `undefined`.
