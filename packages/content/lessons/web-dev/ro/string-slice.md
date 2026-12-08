Când un contact din telefonul tău n-are poză, telefonul arată un cerc cu litere în el: Ana Popescu devine `AP`. Telefonul ia prima literă a numelui, găsește spațiul și ia litera de după el. Un script poate tăia un text în bucăți la fel.

## Fiecare literă are un loc

Fiecare literă a unui text are un număr, locul ei, care începe de la `0`, ca elementele unui array. Punctele, spațiile și cifrele contează și ele ca litere aici:

```text
 p  l  a  j  a  .  p  n  g
 0  1  2  3  4  5  6  7  8
```

## `slice`: o bucată din text

`slice(start, end)` dă înapoi bucata de la locul `start` până la locul `end`, **fără** litera de la `end`:

```js
const fisier = "plaja.png";
console.log(fisier.slice(0, 5));
console.log(fisier.slice(0, 1));
console.log(fisier.slice(6));
```

```text
plaja
p
png
```

`slice(0, 5)` ia locurile 0, 1, 2, 3 și 4: cinci litere. `slice(0, 1)` o ia doar pe prima. Fără `end`, `slice(6)` merge până la sfârșitul textului. Ca `trim()`, `slice` nu schimbă textul: dă înapoi unul nou.

## `indexOf`: unde e?

`indexOf` dă locul unde apare prima dată o bucată în text:

```js
const fisier = "plaja.png";
console.log(fisier.indexOf("."));
console.log(fisier.indexOf("x"));
```

```text
5
-1
```

Punctul e pe locul 5. În text nu e niciun `x`, așa că `indexOf` dă `-1`: „nu l-am găsit”.

## Împreună

`indexOf` găsește locul, iar `slice` taie acolo. Numele fișierului e tot ce e înainte de punct, iar tipul lui e tot ce e după el:

```html preview
<label for="fisier">Numele fisierului</label>
<input id="fisier" />
<p>Nume: <span id="nume"></span></p>
<p>Tip: <span id="tip"></span></p>
<script>
  const fisier = document.querySelector("#fisier");

  fisier.addEventListener("input", () => {
    const punct = fisier.value.indexOf(".");
    if (punct === -1) {
      document.querySelector("#nume").textContent = fisier.value;
      document.querySelector("#tip").textContent = "niciunul";
    } else {
      document.querySelector("#nume").textContent = fisier.value.slice(0, punct);
      document.querySelector("#tip").textContent = fisier.value.slice(punct + 1);
    }
  });
</script>
```

Scrie `plaja.png`: pagina spune `Nume: plaja` și `Tip: png`. Tipul începe cu un loc **după** punct, așa că e `punct + 1`. Scrie `note`, fără punct: `indexOf` dă `-1`, iar pagina spune `Tip: niciunul`.

## Strică-l intenționat

Uită `+ 1`:

```js
document.querySelector("#tip").textContent = fisier.value.slice(punct);
```

Scrie `plaja.png`: pagina spune `Tip: .png`. Bucata începe chiar de la punct. Să greșești cu un loc e cea mai des întâlnită greșeală cu `slice`. Când nu ești sigur, numără locurile pe hârtie.

Acum uită verificarea lui `-1` și scrie `note`. Numele spune `not`, fără ultima literă. `slice(0, -1)` citește `-1` ca „un loc de la sfârșit”, așa că taie ultima literă.

---

## Misiune: Inițiale

**Ce vei vedea**: scrie `Ida Moreau` în căsuța pentru nume. Tichetul spune `Initials: IM`. Scrie doar `Noah`: `Initials: N`.

Echipajul de la poartă scrie pe bagajele fiecărui pasager **inițialele** lui, primele litere ale numelui. Tichetul tău le poate arăta.

- Pe tichet, un element cu id-ul `pass-initials` arată prima literă a numelui și prima literă de după primul lui spațiu, pe măsură ce numele e scris.
- `Clara Diaz Lopez` dă `CD`.
- Un nume dintr-un singur cuvânt dă doar prima lui literă.
- Fără nume, `#pass-initials` e gol.
- Spațiile de la începutul și de la sfârșitul numelui nu contează, ca în restul tichetului.

Litera de după spațiu e cu un loc după el.
