O poză lată cu o plajă arată grozav pe un calculator. Pe un telefon, aceeași poză e o fâșie subțire, iar oamenii din ea sunt niște puncte. Așa că pentru un telefon ai putea s-o decupezi altfel: un pătrat, aproape de oameni. Asta nu e aceeași poză într-o mărime mai mică. E altă poză, aleasă pentru un ecran îngust.

## `srcset` alege doar o mărime

`srcset` din lecția trecută oferă o singură poză în mai multe mărimi, iar browserul alege una. E mereu aceeași poză. Pe un telefon, Pământul lat doar se micșorează, iar satelitul din colțul lui devine un punct minuscul.

## `<picture>` și `<source media>`

`<picture>` conține un `<img>` și, înaintea lui, unul sau mai multe `<source>`. Fiecare `<source>` are un media query în `media` și, în `srcset`, fișierul de arătat când query-ul e adevărat:

```html preview
<picture>
  <source media="(max-width: 400px)" srcset="img/earth-square.jpg" />
  <img src="img/earth-large.jpg" alt="Pamantul vazut din spatiu, cu un satelit" width="640" height="400" />
</picture>
```

Fă panoul previzualizării mai îngust de 400 de pixeli: poza lată devine una pătrată, în jurul satelitului. Fă-l mai lat: poza lată revine.

Browserul citește `<source>`-urile de sus și îl ia pe primul al cărui `media` e adevărat. Dacă niciunul nu e adevărat, folosește `<img>`.

## `<img>` e tot poza

`<picture>` și `<source>` nu arată nimic singure. `<img>` e ce apare: își păstrează `alt`-ul, `class`-ul și CSS-ul, orice fișier ar primi. De asta trebuie să fie acolo și ultimul.

`<img>` poate avea în continuare propriile `srcset` și `sizes`. Atunci își alege mărimea ca înainte, ori de câte ori nu contează niciun `<source>`.

## Strică-l intenționat

Pune `<source>` după `<img>`. Pe o fereastră îngustă, pătratul nu mai vine niciodată: browserul se oprește la `<img>` și nu citește niciodată un `<source>` de după el. Apoi scoate `<picture>` din jurul lor. Un `<source>` contează doar într-un `<picture>`, așa că browserul sare peste el, iar pătratul nu vine nici așa.

---

## Misiune: Un Pământ pătrat pentru telefon

**Ce vei vedea**: pe un telefon, poza e un pătrat, în jurul satelitului de deasupra Pământului. Pe un calculator, e poza lată, ca înainte.

Pe un telefon, poza Pământului e o fâșie subțire, iar satelitul din colțul ei e prea mic ca să-l vezi.

- Într-o fereastră lată de 600 de pixeli sau mai îngustă, poza arată `img/earth-square.jpg`, cea pătrată.
- Într-o fereastră lată de 640 de pixeli, arată `img/earth-small.jpg`, ca înainte.
- Pe un calculator, arată `img/earth-large.jpg`, ca înainte.
- Poza își păstrează textul pentru oamenii care n-o pot vedea, legenda și lățimea.
- Nimic nu iese în lateral.
