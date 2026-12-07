Când îți faci ghiozdanul, începi cu ce-ți trebuie în fiecare zi: cărțile, penarul. Apoi, într-o zi cu sport, adaugi adidașii. Nu pui totul și apoi scoți lucruri. O pagină se poate scrie la fel: întâi ce-i trebuie oricărui ecran, apoi ce adaugă un ecran mai mare.

## Două feluri de a scrie aceeași pagină

Până acum ai scris întâi pagina lată, apoi un query `max-width` care retrage lucruri pentru o fereastră îngustă:

```css
.pagina {
  display: grid;
  grid-template-columns: 2fr 1fr;
}

@media (max-width: 500px) {
  .pagina {
    grid-template-columns: 1fr;
  }
}
```

**Mobile first** (întâi telefonul) le întoarce. Regulile din afara oricărui query sunt ale telefonului: pagina cea mai simplă. Un query `min-width` adaugă așezarea lată, pentru o fereastră cel puțin atât de lată:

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
    grid-template-columns: 1fr;
    gap: 12px;
  }

  @media (min-width: 501px) {
    .pagina {
      grid-template-columns: 2fr 1fr;
    }
  }
  /* /show */
</style>
<div class="pagina">
  <p class="stiri">Piesa de teatru a scolii e vineri la 6 seara. Toata lumea e binevenita!</p>
  <p class="vremea">Insorit, 21 °C</p>
</div>
```

Fă panoul îngust și lat: pagina arată exact ca înainte. S-a schimbat doar felul în care e scrisă.

## De ce întâi telefonul?

- O pagină de telefon e de obicei mai simplă: o coloană, lucruri unul sub altul. Asta face o pagină singură, așa că ai mai puțin de scris.
- Așezarea lată doar **adaugă** reguli. Nu trebuie niciodată să desfaci ceva pe un telefon, ca un span sau o coloană scrise pentru calculator.
- Mulți oameni intră pe site-uri de pe telefon. Când începi de acolo, pagina de telefon nu e niciodată ceva ce uiți.

## Cum întorci numerele

`max-width: 500px` înseamnă 500 de pixeli sau mai îngust. Cealaltă parte a lui e `min-width: 501px`: 501 pixeli sau mai lat. Când întorci un query, adaugă un pixel, altfel la exact 500 contează ambele așezări.

## Strică-l intenționat

Pune `@media (min-width: 501px)` **înaintea** regulii `.pagina`. Pe o fereastră lată contează ambele reguli, iar cea de mai târziu câștigă: coloana unică a telefonului. Așezarea lată nu apare niciodată. Ca înainte, query-urile vin după regulile pe care le schimbă, de obicei la sfârșitul fișierului.

---

## Misiune: Pagina de bord, întâi telefonul

**Ce vei vedea**: pagina de bord arată exact ca acum, la orice lățime. Doar CSS-ul tău e scris invers.

Așezarea paginii tale de bord e scrisă pentru un calculator, iar două query-uri `max-width` retrag lucruri pentru ferestre mai mici.

- Scrie din nou așezarea paginii de bord, întâi pentru telefon.
- În afara query-urilor merge pagina telefonului: cardurile pe o coloană, săptămâna pe două rânduri, panourile unul sub altul.
- Query-urile `min-width` adaugă așezările mai late.
- Pe un telefon, în ferestre late de 560, 600, 760 și 800 de pixeli și pe un calculator, pagina de bord arată ca înainte.
- Nimic nu iese în lateral.
