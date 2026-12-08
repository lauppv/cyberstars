O rețetă spune: „Pune apa la fiert. Când fierbe, pune pastele. Când pastele sunt moi, scurge-le.” Fiecare pas îl așteaptă pe cel dinainte, iar rețeta se citește de sus în jos. Cu `.then`, să aștepți trei lucruri unul după altul înseamnă o funcție într-o funcție într-o funcție. Există un fel de a scrie asta ca rețeta.

## `async` și `await`

Scrie `async` înaintea unei funcții, iar în ea poți scrie `await` înaintea unui promise. `await` așteaptă promise-ul, apoi îți dă valoarea pe care o ține:

```js
async function fierbePaste() {
  console.log("Fierb apa");
  await gatesteMaiTarziu("apa fierbinte", 1000);
  console.log("Pun pastele");
  const paste = await gatesteMaiTarziu("paste moi", 2000);
  console.log("Scurg " + paste);
}

fierbePaste();
console.log("Pun masa");
```

```text
Fierb apa
Pun masa
Pun pastele
Scurg paste moi
```

(`gatesteMaiTarziu` e funcția din lecțiile trecute: un promise al unui fel de mâncare, `ms` milisecunde mai târziu.)

În `fierbePaste`, rândurile rulează unul după altul, iar fiecare `await` își așteaptă promise-ul: o secundă, apoi încă două. `const paste = await ...` păstrează valoarea, cum ar da-o `.then`.

Dar uită-te unde e „Pun masa”. În afara funcției, nimic nu așteaptă. La primul `await`, funcția face o pauză, iar restul scriptului merge mai departe. Pagina nu îngheață niciodată: doar funcția `async` așteaptă, și doar în ea însăși.

Și o funcție săgeată poate fi `async`: `const fierbePaste = async () => { ... };`.

## Strică-l intenționat

Lasă deoparte `await` în `const paste = gatesteMaiTarziu("paste moi", 2000);`. Consola spune imediat „Scurg [object Promise]”: fără `await`, primești bonul, nu pastele. Apoi scoate `async` de pe funcție și păstrează `await`-urile. Browserul refuză tot scriptul: `await` e permis doar într-o funcție `async`, iar consola spune asta.

---

## Misiune: Scanarea radarului

**Ce vei vedea**: rândul `#tracker-status` spune, la o jumătate de secundă distanță:

```text
Scanning 1 of 3
Scanning 2 of 3
Scanning 3 of 3
Starships found
```

Înainte să-și arate navele, trackerul scanează cerul cu radarul, de trei ori. Arată fiecare scanare pe rând și folosește trackerul tău lent ca să aștepți între ele.

- În `tracker.js`, o funcție `async` numită `scanRadar` scrie fiecare pas în `#tracker-status`.
- Merge de la `Scanning 1 of 3` când se deschide pagina până la `Starships found` la final.
- Între doi pași, așteaptă o jumătate de secundă, cu `await` și `answerLater`.
- Pagina o apelează când se deschide, în locul lui `.then` din lecția de mai înainte.
