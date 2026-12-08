Te înscrii într-un joc și îți scrii porecla, dar degetul mare mai atinge și bara de spațiu de câteva ori. Acum lista de scoruri arată `   Racheta   `, cu goluri înainte și după. Sau, mai rău, o poreclă făcută doar din spații. Aproape nimeni nu vrea spațiile de la capetele unui text.

## `trim()`

`trim()` dă înapoi textul fără spațiile de la început și de la sfârșit:

```js
const scris = "   Racheta   ";
console.log(`[${scris}]`);
console.log(`[${scris.trim()}]`);
```

```text
[   Racheta   ]
[Racheta]
```

Parantezele drepte sunt acolo doar ca să vezi unde începe și unde se termină fiecare text. Spațiile din interiorul textului rămân: `"  Racheta Mare  ".trim()` dă `"Racheta Mare"`.

`trim()` nu schimbă textul pe care îl apelezi. Dă înapoi un text nou, așa că păstrează-l într-o variabilă când ai nevoie de el din nou:

```js
const porecla = scris.trim();
```

## Un text făcut doar din spații

Ține minte: un text făcut doar din spații e truthy, pentru că nu e gol. După `trim()`, devine `""`, care e falsy:

```html preview
<label for="porecla">Porecla</label>
<input id="porecla" />
<p>Ecusonul tau: <span id="ecuson">Inca nu ai porecla</span></p>
<script>
  const porecla = document.querySelector("#porecla");
  const ecuson = document.querySelector("#ecuson");

  porecla.addEventListener("input", () => {
    const scris = porecla.value.trim();
    if (scris) {
      ecuson.textContent = scris;
    } else {
      ecuson.textContent = "Inca nu ai porecla";
    }
  });
</script>
```

Scrie trei spații în căsuță: ecusonul tot spune `Inca nu ai porecla`. Scrie `Racheta` după ele: ecusonul spune `Racheta`, fără niciun gol în față.

Browserul nu face `trim` în locul tău. O căsuță `required` care are doar spații în ea contează ca fiind completată, așa că browserul o trimite. Scriptul trebuie s-o verifice.

## Strică-l intenționat

Uită parantezele:

```js
const scris = porecla.value.trim;
```

Scrie `Racheta`. Ecusonul arată:

```text
function trim() { [native code] }
```

Fără `()`, `trim` e doar numele funcției, iar nimic n-o apelează. O funcție e truthy, așa că `if` o lasă să treacă, iar pagina scrie funcția însăși. `trim()` are nevoie de paranteze.

---

## Misiune: Doar spații

**Ce vei vedea**: scrie trei spații în căsuța pentru nume. Tichetul spune `Passenger: No name yet`. Completează restul formularului și dă click pe **Book my seat**. Pagina spune:

```text
Please write your name
```

Scrie `  Ida Moreau  `, cu spații în jur, și trimite din nou. Tichetul spune `Ida Moreau`, iar pagina spune `Seat booked for Ida Moreau on SL-102`.

Tichetul tău arată numele pe măsură ce e scris. Dar un pasager care scrie doar spații primește un rând `Passenger:` gol, iar browserul rezervă un loc pentru nimeni: `required` și `minlength` numără și spațiile.

- Spațiile de la începutul și de la sfârșitul numelui nu contează, nici pe tichet, nici în `#confirmation`.
- Cât timp numele e doar spații, `#pass-name` spune `No name yet`, ca la o căsuță goală.
- O rezervare cu un nume făcut doar din spații nu rezervă niciun loc: `#confirmation` spune `Please write your name`.
