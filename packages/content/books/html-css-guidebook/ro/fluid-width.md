# Lățime fluidă {#fluid-width}

Pentru că utilizatorii pot vedea o pagină web pe aproape orice mărime de dispozitiv sau de fereastră de browser, e important să te asiguri că conținutul încape în viewport-ul lor. **Designul fluid** este o tehnică pentru asta: conținutul se **scalează** și se **rearanjează** (reflow) automat după mărimea containerului.

## Setarea unor lățimi fixe {#setting-fixed-widths}

Oricărui element i se poate da o lățime fixă cu unități CSS absolute, ca `px` sau `rem`. Dar dacă browserul sau containerul se micșorează sub mărimea dată elementului, elementul iese / depășește containerul. Dacă fereastra browserului e prea mică, apare o bară de derulare orizontală.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p>",
  "css": "p {\n\twidth: 700px;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Redimensionează exemplul de mai sus: prinde colțul din dreapta jos și trage. Observă că conținutul nu se adaptează la mărimea ferestrei de previzualizare.

## Lățimi în procente {#percentage-widths}

O soluție este să folosești o valoare în procente (`%`) pentru lățime. Oricum s-ar redimensiona containerul, elementul se redimensionează mereu ca să ocupe procentul dat din lățimea containerului.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p>",
  "css": "p {\n\twidth: 80%;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Redimensionează fereastra de previzualizare de mai sus, prinzând și trăgând colțul din dreapta jos, ca să vezi cum se adaptează conținutul. Schimbă procentul din valoarea `width` și vezi cum se comportă conținutul.

## Max-Width și Min-Width {#max-width--min-width}

### max-width {#max-width}

Lățimile în procente pot fi o problemă dacă lățimea containerului nu e setată. Elementul se tot lărgește pe măsură ce crește browserul, chiar și după punctul în care încă arată bine. Soluția este să folosești proprietatea `max-width` în loc de proprietatea `width`. Cu `max-width`, elementul rămâne fluid și se adaptează la mărimea containerului dacă acesta e mai mic decât mărimea dată, dar nu crește peste ea. **Este o limită de sus pentru mărimea elementului.**

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p>",
  "css": "p {\n\tmax-width: 25rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Redimensionează fereastra de previzualizare de mai sus ca să vezi cum se adaptează exemplul. Observă că textul e fluid până ajunge la 25rem, apoi nu se mai lărgește. Schimbă valoarea `max-width`.

### min-width {#min-width}

La fel, proprietatea `min-width` pune o limită de jos pentru lățimea elementului.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p>",
  "css": "p {\n\tmin-width: 24rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Redimensionează fereastra de previzualizare de mai sus ca să vezi cum se adaptează exemplul. Observă că textul se rearanjează ca să încapă în fereastră până când aceasta are sub 24rem lățime, iar apoi refuză să se mai micșoreze. Schimbă valoarea `min-width`.

## Proprietăți pentru înălțime {#height-properties}

La fel ca `width` și proprietățile înrudite cu ea, există proprietăți asemănătoare pentru înălțime: `height`, `max-height` și `min-height`, care se comportă toate cum te-ai aștepta. Totuși, proprietățile pentru înălțime trebuie folosite cu grijă, pentru că pot strica curgerea naturală a conținutului în jos pe pagină.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p>",
  "css": "p {\n\tbackground-color: lightblue;\n\tmax-height: 4rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Observă cum textul iese din fundal pentru că nu are destulă înălțime. Schimbă valoarea `min-height`. Cum crezi că se va comporta dacă o schimbi în `min-height`?

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0t7pf)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-fluid-width)
