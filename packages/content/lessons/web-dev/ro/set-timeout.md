Pui o pizza în cuptor și pui un cronometru pe 12 minute. Apoi pleci să faci altceva. Când sună cronometrul, scoți pizza. N-ai stat să te uiți la cuptor: cronometrul ți-a spus când. Și JavaScript are cronometre.

## `setTimeout`

`setTimeout` rulează o funcție o dată, mai târziu. Primește funcția și cât să aștepte, în milisecunde:

```js
console.log("Pizza e in cuptor");

setTimeout(() => {
  console.log("Pizza e gata!");
}, 3000);

console.log("Pun masa");
```

```text
Pizza e in cuptor
Pun masa
Pizza e gata!
```

3000 de milisecunde sunt 3 secunde. Uită-te la ordine: „Pun masa” vine **înainte** de „Pizza e gata!”. `setTimeout` nu oprește scriptul ca să aștepte. Pornește cronometrul și merge imediat mai departe, la rândul următor. Trei secunde mai târziu, funcția rulează.

## Pe pagină

Funcția poate schimba pagina, ca orice altă funcție:

```html preview
<p id="mesaj">Stai putin...</p>
<script>
  setTimeout(() => {
    document.querySelector("#mesaj").textContent = "Surpriza!";
  }, 2000);
</script>
```

Pagina spune „Stai puțin...”, iar două secunde mai târziu „Surpriză!”. Schimbă puțin codul și previzualizarea o ia de la capăt: așteaptă din nou cele două secunde.

## O funcție, nu un apel

`setTimeout` are nevoie de funcția însăși, ca s-o poată apela mai târziu. Merge și o funcție cu nume, scrisă fără paranteze:

```js
const suna = () => {
  console.log("Tiriiing!");
};

setTimeout(suna, 1000);
```

## Strică-l intenționat

Dă-i funcția cu paranteze: `setTimeout(suna(), 1000)`. „Tiriiing!” vine imediat, nu după o secundă. `suna()` apelează funcția chiar acolo, iar `setTimeout` primește ce dă ea înapoi, adică nimic. E aceeași greșeală ca la `addEventListener`: dă funcția, nu o apela.

Apoi scrie timpul în secunde: `setTimeout(suna, 2)`. Sună din nou imediat: 2 milisecunde sunt prea puțin ca să vezi ceva. Timpul e mereu în milisecunde.

---

## Misiune: Date în direct

**Ce vei vedea**: când se deschide pagina, sub ultima actualizare, scrie:

```text
Loading live data...
```

Două secunde mai târziu, același rând spune:

```text
Live data loaded
```

Pagina de bord își ia numerele de la calculatoarele stației, ceea ce durează puțin. Echipajul ar trebui să vadă că se întâmplă ceva.

- Sub `#last-update`, adaugă un paragraf cu id-ul `live-status`.
- Spune `Loading live data...` când se deschide pagina.
- La două secunde după ce se deschide pagina, scriptul îl schimbă în `Live data loaded`, o singură dată.
