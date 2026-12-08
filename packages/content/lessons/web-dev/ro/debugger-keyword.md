Un semn de carte stă în carte, la pagina la care vrei să revii. Data viitoare când deschizi cartea, se deschide chiar acolo și nu mai trebuie să cauți pagina. Și codul își poate purta propriul semn de carte, pentru debugger.

## `debugger`

Ca să dai clic pe numărul unui rând în Sources, trebuie întâi să găsești fișierul în listă. Iar semnul se poate pierde când previzualizarea desenează din nou pagina. În schimb, poți scrie breakpoint-ul în cod:

```js
for (const elev of elevi) {
  debugger;
  note[elev.nume] = elev.nota;
}
```

Când DevTools e deschis, codul se oprește la `debugger`, ca la un breakpoint. Partea Scope, mersul pas cu pas și Resume merg la fel. Când DevTools e închis, rândul nu face absolut nimic.

E util unde un breakpoint e greu de pus: într-o funcție apelată din multe locuri sau într-un fișier pe care pagina îl încarcă puțin mai târziu.

## Scoate-l din nou

Un rând `debugger` e pentru tine, nu pentru vizitatorii site-ului tău. După ce ai găsit bug-ul, scoate-l. Altfel, un vizitator care deschide DevTools din orice motiv ar ajunge în codul tău, oprit. Caută `debugger` în fișierele tale înainte să termini.

## Strică-l intenționat

Scrie `debugger` și închide DevTools. Nu se oprește nimic, pentru că rândul merge doar cât e deschis DevTools. Apoi lasă un `debugger` într-o buclă care rulează de o sută de ori și deschide DevTools: apeși Resume de o sută de ori. Pune-l în schimb înaintea buclei, sau într-un `if` care e adevărat doar pentru tura pe care o vrei, ca `if (elev.nume === "Ana") { debugger; }`.

---

## Misiune: Numărătoarea statusurilor

**Ce vei vedea**: sub medie, un rând:

```text
Docked: 2, On the way: 1, Boarding: 1, Leaving: 1
```

Lecția aduce un fișier, `status-count.js`. Funcția lui numără câte nave au fiecare status, dar fiecare număr iese 0. Pune un `debugger` în ea ca să afli de ce.

- Între `#average-crew` și lista cu id-ul `ships`, adaugă un paragraf cu id-ul `status-counts`.
- După ce au ajuns navele, înșiră fiecare status cu numărul lui, din funcția din `status-count.js`, în ordinea în care le dă funcția.
- Fiecare e statusul, două puncte și un spațiu, apoi numărul.
- Între două dintre ele vin o virgulă și un spațiu.
- `status-count.js` numără fiecare navă. Găsește bug-ul cu `debugger` și repară-l în fișierul acela.
- După ce termini, nu mai rămâne niciun `debugger` în fișierele tale.

Un calcul al cărui răspuns nu e păstrat nicăieri nu schimbă nimic.
