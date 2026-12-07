Când trimiți un prieten la magazin, nu stai lângă el cât face cumpărături. Spui: „Scrie-mi când te întorci și spune-mi cât a costat.” Prietenul pleacă, tu faci altceva, iar răspunsul vine mai târziu. O funcție `async` e prietenul ăsta.

## Ce dă înapoi o funcție `async`

O funcție `async` face o pauză la fiecare `await`. Dar cine a apelat-o nu face pauză: scriptul merge imediat mai departe. Atunci ce dă înapoi apelul, dacă funcția nu s-a terminat?

Un **promise**. Fiecare funcție `async` dă înapoi unul, mereu, imediat. Când funcția ajunge la final, promise-ul ține ce a dat înapoi funcția:

```js
async function cumparaturi() {
  await gatesteMaiTarziu("gata", 2000);
  return 12;
}

const drum = cumparaturi();
console.log(drum);
```

```text
Promise {…}
```

`drum` nu e 12: e un promise de 12. Iar tu știi deja cum iei valoarea unui promise: `.then`.

```js
cumparaturi().then((pret) => {
  console.log("Cumparaturile au costat " + pret + " lei");
});
```

```text
Cumparaturile au costat 12 lei
```

Rândul vine două secunde mai târziu, când `cumparaturi` a ajuns la `return`. Într-o altă funcție `async`, `const pret = await cumparaturi();` face același lucru.

De asta puteai să pui `await` și la `gatesteMaiTarziu(...)`, și la o funcție ca `cumparaturi()`: amândouă dau un promise.

## Strică-l intenționat

Lasă deoparte `return 12;`. Funcția se termină tot, iar promise-ul ei vine tot, dar ține `undefined`: „Cumparaturile au costat undefined lei”. Apoi scrie `const pret = cumparaturi();` și scrie `pret` în consolă imediat, fără `.then` sau `await`. Primești promise-ul, nu prețul.

---

## Misiune: Raportul radarului

**Ce vei vedea**: rândul trece prin scanări ca înainte. Când spune `Starships found`, consola arată:

```text
Radar done after 3 scans
```

Radarul ar trebui să raporteze câte scanări a făcut când a terminat, ca restul paginii să știe că cerul a fost verificat.

- `scanRadar` dă înapoi numărul de scanări pe care le-a făcut, `3`, după ce a scris `Starships found`.
- Când se deschide pagina, apelul lui `scanRadar` primește numărul ăsta cu `.then`.
- Apoi scrie `Radar done after 3 scans` în consolă, doar când radarul a terminat.
- Rândul trece în continuare prin cele trei scanări, la o jumătate de secundă distanță.

Numărul vine prin promise, așa că rândul e scris în `.then`.
