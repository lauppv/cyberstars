Înainte să scrii vreun rând de CSS, pagina ta avea deja puțin stil. `h1` era mare și îngroșat, linkurile erau albastre și subliniate, iar `<em>` era înclinat. De unde veneau?

Chiar de la browser. Fiecare browser are propria lui mică foaie de stil. E cam ca o casă nouă cu pereți albi, înainte să-i vopsești. CSS-ul tău e vopseaua de deasupra.

## Stilurile proprii ale browserului

Iată câteva lucruri pe care browserul le face singur:

- titlurile sunt **îngroșate**, iar cu cât nivelul e mai mic, cu atât sunt mai mici;
- `<strong>` e îngroșat, iar `<em>` e înclinat;
- linkurile sunt **albastre și subliniate**, și mov după ce le-ai vizitat;
- paragrafele și titlurile au puțin spațiu deasupra și dedesubt.

Nimic din toate astea nu e în fișierele tale. Browserul le face când nimeni nu spune altceva.

## Regulile tale câștigă

Când CSS-ul tău pune o proprietate, valoarea ta ia locul valorii browserului. Browserul subliniază linkurile, așa că:

```css preview
<style>
  /* show */
  a {
    text-decoration: none;
    color: darkgreen;
  }
  /* /show */
</style>
<p>Esti nou in joc? <a href="https://en.wikipedia.org/wiki/Chess">Citeste despre sah</a> inainte sa incepi.</p>
```

Browserul voia albastru și subliniat. Regula ta spune verde închis și fără linie, așa că asta vezi.

Ce nu spune regula ta rămâne cum l-a făcut browserul. Regula asta nu spune nimic despre îngroșat, așa că un link dintr-un `<strong>` e tot îngroșat.

## Strică-l intenționat

Scoate sublinierea **și** dă-i linkului aceeași culoare ca textului din jur:

```css preview
<style>
  /* show */
  a {
    text-decoration: none;
    color: black;
  }
  /* /show */
</style>
<p>Esti nou in joc? <a href="https://en.wikipedia.org/wiki/Chess">Citeste despre sah</a> inainte sa incepi.</p>
```

Care parte e linkul? Nimeni nu-și dă seama. Un link trebuie să arate mereu altfel decât textul din jurul lui, prin culoare sau prin linie. Așa oamenii știu că pot da clic pe el.

---

## Misiune: Linkuri ale tale

**Ce vei vedea**: Jump to today, Visiting hours, linkul despre stațiile spațiale și Write to the crew apar toate în culoarea ta, fără linie dedesubt.

Linkurile paginii tale au încă albastrul și sublinierea browserului. Dă-le aspectul stației.

- Niciun link nu e subliniat.
- Orice link are o culoare aleasă de tine, nu albastrul browserului.
- Linkurile arată în continuare altfel decât textul din jurul lor.
