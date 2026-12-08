Multe telefoane și calculatoare au un mod întunecat: seara sau toată ziua, tot ecranul se face întunecat, aplicațiile la fel. Unora le place mai mult aspectul deschis, mai ales la lumina zilei. O pagină web poate întreba dispozitivul ce aspect a ales omul lui și să-l urmeze.

## `prefers-color-scheme`

`prefers-color-scheme` e un media query, ca `max-width`. Dar în loc de lățimea ferestrei, întreabă de alegerea omului din setările sistemului său: `dark` sau `light`.

```css preview
<style>
  /* show */
  body {
    background-color: white;
    color: black;
  }

  @media (prefers-color-scheme: dark) {
    body {
      background-color: #121212;
      color: #eeeeee;
    }
  }
  /* /show */

  body {
    font-family: Verdana, sans-serif;
  }
</style>
<p>In ce mod e dispozitivul tau?</p>
```

Dacă dispozitivul tău e în modul întunecat, pagina asta e întunecată. Dacă e în modul deschis, pagina e albă. Schimbă modul din setările dispozitivului și uită-te din nou: pagina se schimbă singură, fără reîncărcare.

## Cu proprietăți personalizate

Cu culorile în proprietăți personalizate, media query-ul trebuie doar să le dea valori noi. Site-ul tău e întunecat implicit, așa că pune cealaltă întrebare: vrea omul un aspect deschis?

```css
@media (prefers-color-scheme: light) {
  html {
    --bg: #fff6d6;
    --fg: #3b2a00;
  }
}
```

Fiecare regulă care folosește `var(--bg)` urmează, pe fiecare pagină.

## Alegerea omului vine prima

Asta îi dă fiecărui vizitator doar ce a ales deja pentru tot dispozitivul lui. Un vizitator care vrea altceva pe site-ul tău va alege pe pagina ta de setări: clasa `light`, pe care o va pune un script mai târziu în partea asta. De asta clasa trebuie să câștige în fața media query-ului. `html.light` e mai specific decât `html`, așa că el câștigă, oriunde ar fi cele două în fișier.

## Strică-l intenționat

Pune întrebarea greșită: `@media (prefers-color-scheme: dark)` în site-ul tău întunecat, cu culorile deschise înăuntru. Acum un dispozitiv în modul întunecat primește tema deschisă, iar unul în modul deschis primește site-ul întunecat: exact pe dos. Citește întrebarea cu voce tare: „dacă omul **preferă** deschis, atunci...”.

Apoi dă-i media query-ului doar un fundal nou: o pagină deschisă cu vechiul text deschis, pe care nu-l poate citi nimeni. O temă își schimbă toate culorile împreună.

---

## Misiune: Urmează dispozitivul

**Ce vei vedea**: pe un dispozitiv în modul deschis, pagina de bord se deschide cu tema deschisă. În modul întunecat, e site-ul întunecat, ca înainte.

Tema deschisă e gata, dar doar clasa o pornește. Vizitatorii al căror dispozitiv e în modul deschis ar trebui s-o primească direct.

- Când sistemul vizitatorului cere un aspect deschis, site-ul arată tema lui deschisă.
- Atunci fiecare paragraf din partea principală, titlul cel mai mare și numerele cardurilor sunt închise pe un fundal deschis, ușor de citit, cu un contrast de cel puțin 4.5.
- Pagina de setări face la fel.
- Când sistemul e în modul întunecat, site-ul rămâne întunecat.
- Clasa `light` pe `<html>` dă în continuare tema deschisă, și în modul întunecat.

Site-ul tău e deja întunecat, așa că întrebarea de pus e dacă omul preferă deschis.
