Ai o regulă pentru vreme: dacă plouă, iei o umbrelă. Într-o zi cu soare, regula e tot acolo. Doar că nu face nimic. Și CSS poate avea reguli de felul ăsta: reguli pentru o fereastră îngustă, care nu fac nimic pe una lată.

## `@media`

`@media` conține reguli CSS care contează doar când întrebarea lui e adevărată. `(max-width: 500px)` întreabă: are fereastra cel mult 500 de pixeli lățime? Un bloc ca ăsta se numește **media query**.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .cutie {
    background-color: #1e3a5f;
    padding: 16px;
    margin: 0;
  }

  /* show */
  .cutie {
    color: #7bd389;
  }

  @media (max-width: 500px) {
    .cutie {
      color: #ffd166;
    }
  }
  /* /show */
</style>
<p class="cutie">Ce culoare am?</p>
```

Fă panoul previzualizării lat: textul e verde. Fă-l îngust, sub 500 de pixeli: textul devine galben. În `@media`, regula pentru `.cutie` vine mai târziu decât prima. Așa că, atunci când întrebarea e adevărată, ea câștigă.

Uită-te la acolade. `@media` are propriile `{ }`, iar regulile merg în ele, fiecare cu propriile `{ }`, ca întotdeauna.

## O așezare pentru o fereastră îngustă

Cele mai utile reguli de schimbat sunt regulile de așezare. Două coloane pe o fereastră lată și una pe o fereastră îngustă:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .stiri,
  .vremea {
    background-color: #1e3a5f;
    padding: 16px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 12px;
  }

  @media (max-width: 500px) {
    .pagina {
      grid-template-columns: 1fr;
    }
  }
  /* /show */
</style>
<div class="pagina">
  <p class="stiri">Piesa de teatru a scolii e vineri la 6 seara. Toata lumea e binevenita!</p>
  <p class="vremea">Insorit, 21 °C</p>
</div>
```

Pe o fereastră îngustă, gridul primește o singură coloană, așa că vremea trece sub știri. În `@media` scrii doar ce se schimbă. Gridul, spațiul dintre coloane și restul rămân.

Un telefon îți arată pagina la lățimea lui doar dacă pagina are tagul viewport, pe care îl știi de la Station Wiki. Fără el, telefonul se poartă ca un ecran lat, iar `@media`-ul tău nu contează niciodată.

## Strică-l intenționat

Scrie `@media (max-width: 500)`, fără `px`. Întrebarea n-are sens fără unitate, așa că browserul sare peste tot `@media`-ul: pe o fereastră îngustă nu se schimbă nimic. Apoi scrie `@media`-ul **înaintea** primei reguli `.pagina`. Acum prima regulă vine mai târziu și câștigă de fiecare dată, așa că așezarea îngustă nu apare niciodată. Un media query vine după regulile pe care le schimbă.

---

## Misiune: Panouri pe o fereastră îngustă

**Ce vei vedea**: într-o fereastră lată de 600 de pixeli sau mai îngustă, cele patru panouri stau unul sub altul, fiecare lat cât pagina:

```text
The launch pad, live
The last launch
The countdown
On duty today
```

Într-o fereastră lată de 600 de pixeli, camera de pe rampă și ultima lansare împart un rând îngust și totul e prea mic.

- Într-o fereastră lată de 600 de pixeli sau mai îngustă, panourile stau unul sub altul.
- Ordinea e: camera de pe rampă, ultima lansare, numărătoarea inversă, cei de serviciu.
- Fiecare panou e lat cât cutia cu panouri.
- În ferestre late de 600 și 560 de pixeli, nimic nu iese în lateral.
- În ferestre mai late, panourile rămân una lângă alta, ca înainte.
