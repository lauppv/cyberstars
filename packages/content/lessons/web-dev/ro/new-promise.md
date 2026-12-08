La un fast-food aglomerat, plătești și primești un bon mic cu un număr pe el. Nu e burgerul tău. E o promisiune: „burgerul tău vine, iar numărul ăsta e felul în care îl vei primi.” Poți să te așezi, să vorbești, să te uiți pe telefon. Când ți se strigă numărul, primești lucrul adevărat.

## O valoare care vine mai târziu

În lecția trecută, răspunsul a venit într-un `setTimeout` și doar funcția aceea îl putea folosi. Codul care vrea răspunsul în altă parte n-are cum să-l primească.

Un **promise** (o promisiune) e bonul JavaScript-ului. E un obiect pe care îl primești **imediat** și care ține locul unei valori care va veni **mai târziu**. Îl poți păstra într-o variabilă, îl poți da înapoi dintr-o funcție și îl poți da altui cod, cu mult înainte să vină valoarea.

## `new Promise` și `resolve`

Faci un promise cu `new Promise` și îi dai o funcție. JavaScript apelează funcția imediat și îi dă `resolve`: felul în care spui „a venit valoarea”.

```js
const comanda = new Promise((resolve) => {
  setTimeout(() => {
    resolve("un burger");
  }, 3000);
});

console.log("Am bonul");
```

```text
Am bonul
```

Rândul apare imediat: când faci un promise, nu aștepți. Trei secunde mai târziu, rulează `resolve("un burger")`, iar promise-ul **ține** acum „un burger”. Încă nu apare nimic pentru asta. În lecția următoare vei citi ce ține un promise.

## O funcție care dă înapoi un promise

De cele mai multe ori, o funcție face promise-ul și îl dă înapoi. Cine apelează funcția primește bonul:

```js
function gatesteMaiTarziu(fel, ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(fel);
    }, ms);
  });
}

const comandaMea = gatesteMaiTarziu("clatite", 2000);
```

`comandaMea` e un promise imediat. Peste două secunde, ține „clatite”. Apelează `gatesteMaiTarziu("supa", 500)`, iar bonul acela ține „supa” o jumătate de secundă mai târziu.

## Strică-l intenționat

Lasă deoparte `return` din `gatesteMaiTarziu`. Promise-ul e făcut tot, dar funcția nu dă nimic înapoi: `comandaMea` e `undefined`, iar bonul nu-l are nimeni. Apoi apelează `resolve()` fără nimic între paranteze. Promise-ul își ține cuvântul, dar ține `undefined`, nu felul de mâncare.

---

## Misiune: Un răspuns, mai târziu

**Ce vei vedea**: `answerLater("Aurora", 500)` dă imediat un promise. O jumătate de secundă mai târziu, promise-ul ține `"Aurora"`. Testele îți apelează singure funcția și scriu în consolă ce găsesc, ca `test: it holds Aurora`.

În curând, trackerul își va lua navele de departe. Până atunci, o funcție a ta va juca rolul trackerului lent și va da un promise al răspunsului lui.

- În `tracker.js`, o funcție `answerLater(value, ms)` dă înapoi imediat un promise nou.
- După `ms` milisecunde, și nu mai devreme, promise-ul ține `value`.
- Rândurile din lecția trecută apar în continuare în consolă.
