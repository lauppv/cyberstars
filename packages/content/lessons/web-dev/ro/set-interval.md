Un cronometru de bucătărie sună o dată. Secundarul unui ceas se mișcă iar și iar, în fiecare secundă, cât timp merge ceasul. Pentru ceva ce trebuie să se întâmple iar și iar, mereu după același timp, JavaScript are alt cronometru.

## `setInterval`

`setInterval` primește aceleași două lucruri ca `setTimeout`: o funcție și un timp în milisecunde. Dar apelează funcția **iar și iar**, de fiecare dată după tot atâta timp:

```js
let secunde = 0;

setInterval(() => {
  secunde = secunde + 1;
  console.log(`${secunde} s`);
}, 1000);
```

```text
1 s
2 s
3 s
4 s
```

Și tot așa, un rând în fiecare secundă, cât timp e deschisă pagina. `setTimeout` ar fi scris `1 s` și s-ar fi oprit.

## Un ceas pe pagină

O funcție care scrie ora, apelată în fiecare secundă, face un ceas:

```html preview
<p id="ceas"></p>
<script>
  const arataOra = () => {
    document.querySelector("#ceas").textContent = new Date().toLocaleTimeString("en-GB");
  };
  arataOra();
  setInterval(arataOra, 1000);
</script>
```

Pagina arată ora, ca `09:30:15`, și se schimbă în fiecare secundă. Aici contează două detalii:

- `new Date()` e **în** funcție, așa că fiecare apel citește ora din nou. În afara ei, ceasul ar arăta aceeași oră pentru totdeauna.
- `arataOra()` e apelată o dată singură, înainte de `setInterval`. Primul apel al lui `setInterval` vine abia după o secundă întreagă, iar rândul ar fi gol până atunci.

`"en-GB"` scrie ora cum se scrie în Marea Britanie: ore de la 00 la 23, fiecare parte cu două cifre. Ca la noi.

## Strică-l intenționat

Citește ora o singură dată, înainte de cronometru:

```js
const ora = new Date().toLocaleTimeString("en-GB");
setInterval(() => {
  document.querySelector("#ceas").textContent = ora;
}, 1000);
```

Ceasul se oprește la momentul în care s-a deschis pagina. Funcția rulează în fiecare secundă, dar scrie de fiecare dată același `ora` vechi. Tot ce trebuie să se schimbe la fiecare apel trebuie calculat în funcție.

---

## Misiune: Ora stației

**Ce vei vedea**: la 9:30 dimineața, sub rândul cu datele în direct, pagina de bord spune:

```text
Station time: 09:30:00
```

O secundă mai târziu, spune `Station time: 09:30:01`, și tot așa.

Echipajul trăiește după ora stației. Pagina de bord ar trebui să arate un ceas care merge singur.

- Sub `#live-status`, adaugă un paragraf cu id-ul `station-clock`.
- Spune `Station time: `, apoi ora: ore de la 00 la 23, minute și secunde, fiecare cu două cifre și un `:` între ele, ca în exemplu.
- Arată ora imediat ce se deschide pagina.
- Merge mai departe în fiecare secundă.

Apelează-ți singur funcția o dată, apoi lasă-l pe `setInterval` s-o apeleze în fiecare secundă.
