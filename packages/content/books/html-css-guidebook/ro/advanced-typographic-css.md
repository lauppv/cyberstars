# CSS tipografic avansat {#advanced-typographic-css}

Am vorbit deja despre [proprietățile CSS de bază](typographic-properties.md) care controlează tipografia în CSS, dar există mai multe tehnici avansate care pot da mai mult control și mai multă unitate textului unui site.

## Scări modulare {#modular-scales}

Unul dintre rolurile principale ale CSS-ului tipografic, mai ales pentru titluri, este să creeze o ierarhie vizuală a informației. Asta se poate obține în multe feluri, dar una dintre cele mai folosite tehnici este să dai mărimi de text diferite diverselor titluri, cu proprietatea `font-size`. Ce mărime are fiecare titlu e o chestiune de design, dar o metodă prin care te asiguri că mărimile se potrivesc armonios este să folosești puțină matematică. O **scară modulară** (modular scale) pentru text folosește un raport numeric ca multiplicator ca să ajungă la fiecare mărime nouă. De exemplu:

- Să zicem că vrem să folosim un raport de `1.5`.
- Știm că textul de bază are mărimea `1rem`.
- Deci, ca să ajungem la următoarea mărime, înmulțim `1rem` cu `1.5` și ajungem la valoarea `1.5rem`. Aceasta e mărimea primului nostru titlu.
- Ca să obținem a doua mărime, înmulțim *prima mărime* cu raportul. Deci `1.5rem` înmulțit cu `1.5` ne dă a doua mărime, `2.25rem`.
- La fel, pentru a treia mărime, înmulțim *a doua mărime* cu raportul. Asta ne dă a treia mărime, `3.375rem`.
- Și tot așa, până avem câte mărimi ne trebuie.

Iată cum arată în practică. Observă cum mărimile cresc armonios:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "h1 {\n\tfont-size: 3.375rem;\n}\n\t\t\t\t\nh2 {\n\tfont-size: 2.25rem;\n}\n\t\t\t\t\nh3 {\n\tfont-size: 1.5rem;\n}",
  "tab": "css"
}
```

### Lasă browserul să facă calculele {#letting-the-browser-do-the-math}

Tehnica scării modulare e o unealtă de design bună, dar putem face lucrurile mai ușor de gestionat lăsând browserul să facă calculele pentru noi. Ca să meargă, va trebui să folosim [variabile CSS](variables.md) și *funcția calc* din CSS, care e un fel de calculator direct în cod.

Dacă facem fiecare mărime o variabilă, putem folosi funcția calc ca să înmulțim raportul cu mărimea anterioară:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "html {\n\t--ratio: \t\t1.5;\n\t--size-one: \tcalc( 1rem * var(--ratio) );\n\t--size-two: \tcalc( var(--size-one) * var(--ratio) );\n\t--size-three: \tcalc( var(--size-two) * var(--ratio) );\n}\n\t\t\t\t\nh1 {\n\tfont-size: var(--size-three);\n}\n\t\t\t\t\nh2 {\n\tfont-size: var(--size-two);\n}\n\t\t\t\t\nh3 {\n\tfont-size: var(--size-one);\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Ce se întâmplă dacă schimbi valoarea variabilei *ratio*? Observă cum toate mărimile sunt recalculate și tot textul se scalează pe măsură. Poți să-ți dai seama cum să creezi o a patra mărime?

## Text responsive {#responsive-type}

Ca orice pe web, tipografia trebuie să fie *responsive*, pentru că n-ai cum să știi pe ce mărime de ecran se uită un utilizator la pagină. De obicei, e la fel de simplu ca mărirea textului într-o serie de [media queries](responsive-design.md), după viewport-ul utilizatorului.

Dacă folosim unități absolute ca `px` pentru mărimea textului, fiecare element trebuie redimensionat pe rând în fiecare media query nou:

```css
h1 {
	font-size: 25px;
}
												  
h2 {
	font-size: 20px;
}
												  
@media ( min-width: 600px ) {
	
	html {
		font-size: 18px;
	}
												  
	h1 {
		font-size: 30px;
	}

	h2 {
		font-size: 22.5px;
	}											  
	
}
```

Dar există o cale mai bună! Dacă folosești unitatea `rem` pentru mărimea întregului text, procesul devine mult mai ușor. Unitatea `rem` este o unitate *relativă*, adică, atâta timp cât toate celelalte elemente au mărimea în `rem`, putem schimba mărimea tuturor elementelor schimbând un singur număr. Asta pentru că definiția lui `1rem` se poate schimba. Mai exact, `1rem` este egal cu mărimea de font setată pe selectorul `html`. Implicit, aceasta e `16px`, dar o putem schimba în ce vrem:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "h1 {\n\tfont-size: 2rem;\n}\n\t\t\t\t\nh2 {\n\tfont-size: 1.5rem;\n}\n\t\t\t\t\nh3 {\n\tfont-size: 1.25rem;\n}\n\n@media ( min-width: 600px ) {\n\n\thtml {\n\t\tfont-size: 20px;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Prinde colțul din dreapta jos al demo-ului de mai sus și redimensionează-l. Observă cum *toate* elementele își schimbă mărimea după mărimea viewport-ului. Ce se întâmplă dacă schimbi mărimea fontului setată în media query?

### Scară modulară responsive cu variabile {#responsive-modular-scale-with-variables}

Deși schimbarea valorii lui `1rem` e o tehnică puternică pentru a face textul responsive, s-ar putea uneori să descoperi că saltul de mărime dintre titluri are nevoie de un raport mai mare pe desktop decât pe mobil. Dacă folosești o scară modulară cu calc și variabile, ca mai sus, poți pur și simplu să schimbi *variabila raportului* într-un media query, iar toate variabilele de mărime sunt recalculate la acea lățime a viewport-ului:

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph</p>",
  "css": "html {\n\t--ratio: \t\t1.2;\n\t--size-one: \tcalc( 1rem * var(--ratio) );\n\t--size-two: \tcalc( var(--size-one) * var(--ratio) );\n\t--size-three: \tcalc( var(--size-two) * var(--ratio) );\n}\n\nh1 {\n\tfont-size: var(--size-three);\n}\n\nh2 {\n\tfont-size: var(--size-two);\n}\n\nh3 {\n\tfont-size: var(--size-one);\n}\n\n@media ( min-width: 600px ) {\n\n\thtml {\n\t\t--ratio: 1.6;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Prinde colțul din dreapta jos al demo-ului de mai sus și redimensionează-l. Observă cum *toate* elementele își schimbă mărimea când se schimbă variabila raportului. Ce se întâmplă dacă schimbi numărul variabilei raportului în media query?

## Lecție video {#video-lesson}

[Urmărește lecția video](https://scrimba.com/s0t0l1)

## Resurse {#resource-links}

- [Practical Typography: o carte online gratuită despre arta tipografiei](https://practicaltypography.com/)
- [Pro Web Type: o carte online gratuită despre text pe web](https://prowebtype.com/)
- [Tipografie pentru interfețe](https://viljamis.com/2016/typography-for-user-interfaces/)
- [O privire practică asupra alegerii fonturilor](http://typecast.com/blog/show-and-tell-a-practical-look-at-choosing-type)
- [O explorare a site-urilor axate pe tipografie](https://www.smashingmagazine.com/2013/10/an-exploration-of-type-focused-websites/)
- [Text agasant de lizibil cu unități de viewport](https://www.zachleat.com/web/obnoxiously-readable/)

## Unelte {#tool-links}

- [O unealtă pentru crearea scărilor tipografice modulare](https://type-scale.com/)
- [Referință pentru entitățile de caractere HTML](https://www.toptal.com/designers/htmlarrows/)
