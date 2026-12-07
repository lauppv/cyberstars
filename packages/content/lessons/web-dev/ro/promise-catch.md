Uneori, la fast-food, cineva vine la masa ta și spune: „Ne pare rău, nu mai avem burgeri.” Bonul nu ți-a adus un burger, dar nici nu te-a lăsat să aștepți la nesfârșit. Ți-a adus o veste proastă, iar acum poți alege altceva.

## Un promise poate da greș

Să ceri ceva de la un calculator îndepărtat nu merge mereu: internetul a picat, celălalt calculator e stricat, adresa e greșită. Un promise poate spune asta. Pe lângă `resolve`, funcția din `new Promise` primește o a doua, `reject`: „n-a mers, și iată de ce”.

```js
function gatesteMaiTarziu(fel, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fel === "burger") {
        reject("Nu mai avem burgeri");
      } else {
        resolve(fel);
      }
    }, ms);
  });
}
```

Un promise se termină într-un singur fel. E **rezolvat** cu o valoare sau **respins** cu un motiv. După ce s-a terminat, rămâne așa.

## `.catch`

`.then` rulează doar când promise-ul e rezolvat. Pentru unul respins, `.catch` primește o funcție, care primește motivul:

```js
gatesteMaiTarziu("burger", 1000)
  .then((fel) => {
    console.log("Mananc " + fel);
  })
  .catch((problema) => {
    console.log("Ghinion: " + problema);
  });
```

```text
Ghinion: Nu mai avem burgeri
```

Funcția din `.then` nu rulează niciodată. Cere `"clatite"` în schimb și primești `Mananc clatite`, iar funcția din `.catch` nu rulează niciodată. Cele două sunt scrise una după alta, așa că codul se citește ca o propoziție: fă asta, altfel aia.

## Strică-l intenționat

Scrie funcția cu un singur parametru: `new Promise((reject) => ...)`. Numele nu contează, dar ordinea da: primul parametru e mereu cel care rezolvă. Așa că `reject("Nu mai avem")` acum **rezolvă** promise-ul, iar `.then` mănâncă un burger numit „Nu mai avem”. Apoi lasă deoparte `.catch` și respinge. Motivul apare în consolă ca eroare. Un eșec pe care nu-l prinde nimeni e o eroare pe pagină.

---

## Misiune: Un tracker care dă greș

**Ce vei vedea**: `failLater("No answer from the tracker", 800)` dă imediat un promise. 800 de milisecunde mai târziu, e respins cu `"No answer from the tracker"`. Așa că un `.catch` primește textul ăsta, iar un `.then` nu rulează niciodată. Testele îl încearcă singure și scriu în consolă ce găsesc, ca `test: caught No answer from the tracker`.

Trackerul tău lent răspunde mereu. Unul adevărat uneori nu răspunde, iar pagina trackerului va trebui să se descurce cu asta. Scrie geamănul care dă greș al lui `answerLater`.

- În `tracker.js`, o funcție `failLater(message, ms)` dă înapoi imediat un promise nou.
- După `ms` milisecunde, și nu mai devreme, promise-ul e respins cu `message`.
- Rândul trackerului spune în continuare `Starships found` la o secundă după ce se deschide.

`reject` e al doilea parametru, chiar și când nu-ți trebuie primul.
