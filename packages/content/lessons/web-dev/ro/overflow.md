Toarnă prea mult suc într-un pahar și dă pe dinafară. Pune prea mult text într-o cutie cu înălțime fixă și dă și el pe dinafară: iese din cutie, peste ce vine după. Asta se numește **overflow**, iar CSS-ul te lasă să hotărăști ce se întâmplă cu el.

## `overflow`

```css preview
<style>
  .nota {
    background-color: lightyellow;
  }

  /* show */
  .nota {
    max-height: 100px;
    overflow: auto;
  }
  /* /show */
</style>
<p class="nota">Regulile piscinei: fa dus inainte sa inoti. Nu alerga pe gresie. Nimic din sticla langa apa. Copiii sub opt ani inoata cu un adult. Partea adanca e pentru cei care pot inota o lungime intreaga. Salvamarii au ultimul cuvant. Obiectele pierdute sunt la receptie.</p>
```

Notița are cel mult 100 de pixeli înălțime. Dacă textul ei e mai lung, `overflow` hotărăște ce se face cu restul:

- `visible`: ce face orice cutie în mod obișnuit. Textul iese din cutie;
- `hidden`: restul e tăiat. E tot în HTML, dar nu-l mai vede nimeni;
- `scroll`: o bară de derulare în cutie, mereu acolo;
- `auto`: o bară de derulare în cutie, dar doar când textul nu încape.

Cel mai des vei folosi `auto`. Cutia își păstrează mărimea, iar vizitatorii pot citi tot derulând în ea.

## O singură direcție

`overflow-y` e doar pentru sus-jos, iar `overflow-x` doar pentru stânga-dreapta:

```css preview
<style>
  .nota {
    background-color: lightyellow;
  }

  /* show */
  .nota {
    max-height: 100px;
    overflow-y: auto;
  }
  /* /show */
</style>
<p class="nota">Regulile piscinei: fa dus inainte sa inoti. Nu alerga pe gresie. Nimic din sticla langa apa. Copiii sub opt ani inoata cu un adult. Partea adanca e pentru cei care pot inota o lungime intreaga. Salvamarii au ultimul cuvant. Obiectele pierdute sunt la receptie.</p>
```

## Strică-l intenționat

Folosește `hidden` pe o cutie cu text:

```css preview
<style>
  .nota {
    background-color: lightyellow;
  }

  /* show */
  .nota {
    max-height: 100px;
    overflow: hidden;
  }
  /* /show */
</style>
<p class="nota">Regulile piscinei: fa dus inainte sa inoti. Nu alerga pe gresie. Nimic din sticla langa apa. Copiii sub opt ani inoata cu un adult. Partea adanca e pentru cei care pot inota o lungime intreaga. Salvamarii au ultimul cuvant. Obiectele pierdute sunt la receptie.</p>
```

Finalul textului a dispărut. Nimeni nu știe că mai era ceva și nimeni nu-l poate citi. `hidden` e pentru lucruri pe care chiar vrei să le tai, cum ar fi marginile unei poze. Nu-l folosi niciodată pe un text de care oamenii au nevoie.

---

## Misiune: Biografii scurte

**Ce vei vedea**: orice card de pe `crew.html` are un paragraf despre membrul echipajului. Un paragraf lung se oprește după vreo trei rânduri, iar restul îl citești derulând în el.

Fiecare card al echipajului primește o scurtă biografie: câteva propoziții despre fiecare om. Dar unele sunt lungi și le-ar face cardurile mult mai înalte decât celelalte.

- Orice card are un paragraf cu clasa `bio`.
- Fiecare bio are câteva propoziții scrise de tine.
- Un bio are cel mult 100 de pixeli înălțime.
- Un bio mai lung se derulează în cutia lui: nimic nu iese din ea și nimic nu e tăiat de tot.
