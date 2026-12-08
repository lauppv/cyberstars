Înapoi la fast-food, ai bonul. Ce faci când ți se strigă numărul? Te ridici și îți iei burgerul. Ai hotărât asta înainte să fie gata: „când vine, îl iau”. Cu un promise, scrii hotărârea asta.

## `.then`

`.then` primește o funcție și i-o dă promise-ului. Când promise-ul ține valoarea, funcția rulează, cu valoarea ca parametru:

```js
function gatesteMaiTarziu(fel, ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(fel);
    }, ms);
  });
}

gatesteMaiTarziu("clatite", 2000).then((fel) => {
  console.log("Mananc " + fel);
});

console.log("Pun masa");
```

```text
Pun masa
Mananc clatite
```

„Pun masa” apare imediat. Două secunde mai târziu, promise-ul ține „clatite”, iar funcția dată lui `.then` rulează cu ea. Nu aștepți niciodată tu: spui ce se întâmplă mai departe și mergi înainte.

## Pe pagină

Funcția poate schimba pagina, ca oricare alta:

```html preview
<p id="comanda">Se gateste...</p>
<script>
  const gatesteMaiTarziu = (fel, ms) =>
    new Promise((resolve) => setTimeout(() => resolve(fel), ms));

  gatesteMaiTarziu("Clatitele sunt gata!", 2000).then((text) => {
    document.querySelector("#comanda").textContent = text;
  });
</script>
```

Pagina spune „Se gateste...”, iar două secunde mai târziu „Clatitele sunt gata!”. Schimbă puțin codul și urmărește din nou.

## Strică-l intenționat

Scrie valoarea direct în pagină, fără `.then`:

```js
const comanda = gatesteMaiTarziu("Clatitele sunt gata!", 2000);
document.querySelector("#comanda").textContent = comanda;
```

Pagina spune `[object Promise]`. `comanda` e bonul, nu clătitele: valoarea încă nu e acolo. Doar `.then` primește valoarea, când e acolo.

Apoi dă-i lui `.then` un apel, nu o funcție: `.then(arata("Clatite"))`. Textul apare imediat, ca la `setTimeout`: `arata(...)` rulează chiar acolo. Dă funcția.

---

## Misiune: Găsite!

**Ce vei vedea**: deschide trackerul. Rândul spune `Loading the starships...` cu spinnerul lui, iar o secundă mai târziu:

```text
Starships found
```

Rândul trackerului spune că se încarcă. Folosește trackerul tău lent, `answerLater`, ca să-l schimbi când vine răspunsul.

- Când se deschide pagina, `tracker.js` îi cere lui `answerLater` textul `Starships found`, într-o secundă.
- Când promise-ul îl ține, textul lui devine tot textul din `#tracker-status`, cu spinner cu tot.
- Înainte de asta, rândul spune în continuare că se încarcă.

`textContent` primește valoarea promise-ului, nu promise-ul.
