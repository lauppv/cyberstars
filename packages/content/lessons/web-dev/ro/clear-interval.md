La startul unei curse, cineva numără invers: 3, 2, 1, start! La „start”, numărătoarea se oprește. Nimeni nu continuă cu minus 1, minus 2. Și o numărătoare inversă făcută cu `setInterval` are nevoie de un mod de a se opri.

## Un cronometru care nu se oprește niciodată

`setInterval` merge cât timp e deschisă pagina:

```js
let ramase = 3;
setInterval(() => {
  console.log(ramase);
  ramase = ramase - 1;
}, 1000);
```

```text
3
2
1
0
-1
-2
```

Și tot așa, un rând în fiecare secundă, la nesfârșit.

## `clearInterval`

`setInterval` dă înapoi un număr: id-ul cronometrului, ca un bon pentru el. Păstrează-l într-o variabilă și dă-i-l lui `clearInterval` ca să oprești cronometrul ăla:

```js
let ramase = 3;
const cronometru = setInterval(() => {
  if (ramase === 0) {
    console.log("Start!");
    clearInterval(cronometru);
  } else {
    console.log(ramase);
    ramase = ramase - 1;
  }
}, 1000);
```

```text
3
2
1
Start!
```

După „Start!” nu mai vine nimic: cronometrul a dispărut. Funcția își poate opri singură cronometrul, ca aici, sau îl poate opri orice alt cod, cât timp are id-ul.

Și `setTimeout` dă un id, iar `clearTimeout` îl oprește înainte să ruleze.

## Pornești la un click

O numărătoare inversă pornește des de la un buton. Atunci `setInterval` intră în funcția click-ului:

```html preview
<button type="button" id="porneste">Porneste</button>
<p id="numar"></p>
<script>
  document.querySelector("#porneste").addEventListener("click", () => {
    let ramase = 3;
    document.querySelector("#numar").textContent = ramase;
    const cronometru = setInterval(() => {
      ramase = ramase - 1;
      if (ramase === 0) {
        document.querySelector("#numar").textContent = "Start!";
        clearInterval(cronometru);
      } else {
        document.querySelector("#numar").textContent = ramase;
      }
    }, 1000);
  });
</script>
```

Apasă Porneste: 3, 2, 1, Start!, și se oprește acolo.

## Strică-l intenționat

Șterge rândul `clearInterval(cronometru);` din exemplu și apasă Porneste. Primești 3, 2, 1, Start!, iar o secundă mai târziu -1, apoi -2, -3... Funcția rulează în continuare în fiecare secundă și nimic nu-i spune să se oprească. O numărătoare inversă are mereu nevoie de `clearInterval`.

Apoi pune rândul la loc și apasă Porneste de două ori, repede. Acum rulează două cronometre deodată, fiecare cu numărătoarea lui, amândouă scriind pe același rând. Aici arată aceleași numere, la o clipă distanță, dar pagina face totul de două ori. Un buton care pornește un cronometru ar trebui să aștepte până se termină cronometrul. `disabled`, din Boarding Form, îl oprește să fie apăsat din nou.

---

## Misiune: Numărătoarea inversă a lansării

**Ce vei vedea**: sub sunetul numărătorii inverse, un buton ca „Start the countdown”. Un click arată `10`, apoi `9` o secundă mai târziu, până la `1`, iar apoi:

```text
Lift off!
```

Panoul numărătorii inverse ar trebui să numere invers până la o lansare, de la un buton.

- În panoul numărătorii inverse, adaugă un buton cu id-ul `start-countdown`.
- Adaugă un paragraf cu id-ul `launch-countdown`, gol până se apasă butonul.
- Un click arată `10`, apoi în fiecare secundă un număr cu unu mai mic, până la `1`.
- La o secundă după `1`, spune `Lift off!` și rămâne așa: numărătoarea se oprește.
- Cât timp numără, butonul nu poate fi apăsat.
- După `Lift off!`, poate fi apăsat din nou, iar o numărătoare nouă pornește de la 10.

Păstrează id-ul cronometrului într-o variabilă, ca să-l poți opri.
