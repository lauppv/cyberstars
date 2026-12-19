# Proprietăți tipografice {#typographic-properties}

Cea mai mare parte din conținutul unui site obișnuit este text, așa că nu e de mirare că CSS oferă multe proprietăți pentru **personalizarea tipografică**. Arta tipografiei este un subiect de sine stătător, dar iată câteva dintre cele mai des folosite proprietăți CSS legate de text.

## Font-Family {#font-family}

`font-family` dă o listă de fonturi de folosit. Motivul pentru care dai mai multe fonturi este că browserul verifică în sistemul utilizatorului dacă fontul este disponibil. Dacă nu este, trece la următorul font din listă. Dacă dai și un tip generic de font, cum ar fi „sans-serif”, te asiguri că browserul utilizatorului poate folosi fontul lui implicit de acel stil, dacă niciunul dintre fonturile cerute nu este instalat.

> Numele de fonturi care **conțin spații** trebuie puse între **ghilimele**.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t\t\t\t",
  "css": "p {\n\tfont-family: Geneva, \"Lucida Sans\", Verdana, sans-serif;\n}",
  "tab": "css"
}
```

## Font-Size {#font-size}

Mărimea fonturilor se poate stabili cu majoritatea unităților de mărime din CSS. (Vezi [ghidul de referință](https://codepen.io/JosiahACC/pen/OQVrva).) Dacă folosești procente, mărimea fontului va fi un procent din mărimea fontului elementului părinte.

Unitățile `rem` sunt o alegere foarte bună.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n",
  "css": "p {\n\tfont-size: 1.2rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi mărimea în unități `rem` și vezi ce se întâmplă cu textul. Te gândești și la alte unități de mărime pe care să le încerci? Ce se întâmplă când le folosești?

## Font-Weight {#font-weight}

`font-weight` stabilește dacă textul apare îngroșat (bold), normal, subțire și așa mai departe. Valoarea se poate seta cu cuvinte cheie ca „bold” sau „normal”, ori cu valori numerice din 100 în 100, unde 400 este echivalentul lui „normal”.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tfont-weight: bold;\n}",
  "tab": "css"
}
```

## Font-Style {#font-style}

`font-style` stabilește dacă textul este normal sau italic.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tfont-style: italic;\n}",
  "tab": "css"
}
```

## Color {#color}

În CSS, culorile se pot scrie în mai multe formate. Pentru o explicație mai detaliată, vezi [capitolul despre formatele de culoare](https://codepen.io/JosiahACC/pen/qxdLMX).

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tcolor: #4286f4;\n}",
  "tab": "css"
}
```

## Line-Height {#line-height}

`line-height` nu are nevoie de unități pentru valoare. Implicit, valoarea este relativă la mărimea textului, așa că dacă valoarea este 2, line-height-ul este de două ori font-size-ul.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. \"What has happened to me?\" he thought.</p></pre>\n\t",
  "css": "p {\n\tline-height: 1.7;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi numărul ca să ajustezi `line-height`-ul.

## Text-Transform {#text-transform}

`text-transform` îți permite să schimbi literele mari și mici ale textului din CSS. De obicei e mai bine să faci asta în CSS decât în HTML, pentru că de obicei e o alegere de stil, nu o parte din înțelesul textului.

Valorile des folosite sunt: *capitalize, uppercase, lowercase* și *none.* None pur și simplu anulează orice valori aplicate în altă parte.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.</p></pre>\n\t",
  "css": "p {\n\ttext-transform: uppercase;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferitele valori pentru `text-transform`. Ce se întâmplă când încerci `capitalize`, `lowercase` sau `none`?

## Text-Decoration {#text-decoration}

`text-decoration` îți permite să adaugi sau să elimini elemente decorative aplicate textului, cum ar fi sublinierile sau tăieturile.

Valorile des folosite sunt: *underline, overline, line-through* și *none.* None pur și simplu anulează orice valori aplicate în altă parte.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.</p></pre>\n\t",
  "css": "p {\n\ttext-decoration: underline;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferitele valori pentru `text-decoration`. Ce se întâmplă când încerci `overline`, `line-through` sau `none`?

## Letter-Spacing {#letter-spacing}

`letter-spacing` controlează spațierea literelor (tracking), adică spațiul dintre fiecare pereche de litere. `em` este adesea o alegere bună de unitate pentru această proprietate, pentru că este relativă la textul căruia i se aplică.

```demo
{
  "html": "<p>One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.</p></pre>\n\t",
  "css": "p {\n\tletter-spacing: .3em;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferite valori și diferite unități de măsură pentru `letter-spacing` și vezi ce se întâmplă.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0suq9)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-type-basic)

## Resurse {#resource-links}

- [Practical Typography: o carte online gratuită despre arta tipografiei](https://practicaltypography.com/)
- [Pro Web Type: o carte online gratuită despre text pe web](https://prowebtype.com/)
- [Tipografia pentru interfețe de utilizator](https://viljamis.com/2016/typography-for-user-interfaces/)
- [O privire practică asupra alegerii fonturilor](http://typecast.com/blog/show-and-tell-a-practical-look-at-choosing-type)
- [O explorare a site-urilor axate pe text](https://www.smashingmagazine.com/2013/10/an-exploration-of-type-focused-websites/)
- [Text enervant de lizibil cu unități de viewport](https://www.zachleat.com/web/obnoxiously-readable/)

## Unelte {#tool-links}

- [Un instrument pentru crearea scărilor tipografice modulare](https://type-scale.com/)
- [Referință pentru entitățile de caractere HTML](https://www.toptal.com/designers/htmlarrows/)

> Ca să afli mai multe despre stilizarea textului, citește capitolul [CSS tipografic avansat](advanced-typographic-css.md).
