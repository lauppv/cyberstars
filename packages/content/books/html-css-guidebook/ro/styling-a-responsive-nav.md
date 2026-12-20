# Stilizarea unui meniu de navigare responsive {#styling-a-responsive-nav}

Ca exemplu din lumea reală de responsive design, hai să vedem cum am putea stiliza un meniu de navigare simplu pentru un site, folosind tipare de design obișnuite. E un exemplu simplu, dar ne poate învăța multe lucruri.

## HTML-ul {#the-html}

Ca să începem, avem nevoie mai întâi de un HTML solid pentru meniul de navigare. Vom folosi linkuri `a` pentru fiecare link în parte. Clar sunt elementul potrivit pentru treaba asta. Și, fiindcă știm că acesta e meniul de navigare al site-ului, îl vom pune într-un element `nav`, care înseamnă „un set de linkuri pentru a te deplasa printr-un site, o pagină sau un articol”. În sfârșit, în interiorul `nav` vom folosi o listă neordonată (`ul`) care să conțină lista de linkuri. Asta îi ajută pe utilizatorii care navighează pe site cu un screen reader, pentru că le spune *câte* linkuri sunt, așa că pot sări peste meniu cu totul dacă li se pare prea lung.

> Dacă începem doar cu HTML-ul, ne asigurăm că structura elementelor este **semantică**, în loc să alegem elementele după cum arată.

HTML-ul complet, doar cu stilurile implicite ale browserului, arată așa:

```demo
{
  "html": "<nav>\n\t<ul>\n\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t<li><a href=\"about.html\">About</a></li>\n\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t</ul>\n</nav>",
  "css": ""
}
```

## Stiluri mobile-first {#mobile-first-styles}

Când faci un design responsive, aproape mereu e cel mai bine să folosești o abordare *mobile-first*, adică primele stiluri pe care le scrii, cele scrise în afara oricărui media query, sunt cele pentru cea mai mică lățime de viewport. Așa pornești de la o stare mai puțin complicată și apoi adaugi treptat complexitate cu media queries, pe măsură ce viewport-ul se lățește.

> **Abordarea mobile-first** te scutește să lucrezi invers, scoțând înapoi complexitate pe care ai adăugat-o deja.

### Stilizarea listei {#styling-the-list}

Mai întâi, hai să scăpăm de buline, care marchează fiecare element de listă (`li`), folosind `list-style`. Vrem să facem asta doar pentru elementele de listă din meniu, nu și pentru alte elemente de listă care ar putea apărea în altă parte pe site, așa că putem folosi un *selector descendent*, cu un spațiu, ca să selectăm doar elementele de listă dintr-un `nav`.

> Ai grijă să selectezi **doar** elementele de listă din meniul de navigare. Altfel, stilurile tale se vor aplica tuturor elementelor de listă de pe site.

```demo
{
  "html": "<nav>\n\t<ul>\n\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t<li><a href=\"about.html\">About</a></li>\n\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t</ul>\n</nav>",
  "css": "nav li {\n\tlist-style: none;\n}",
  "tab": "css"
}
```

Bulinele au dispărut! Dar avem o problemă. Tot textul e puțin mutat spre dreapta față de marginea din stânga a paginii. Cu inspectorul din instrumentele pentru dezvoltatori vom vedea că asta vine de la `padding-left`, pe care `ul` îl are implicit. Îl putem elimina punând acel padding pe zero, având grijă din nou să facem asta doar pentru listele neordonate care sunt descendenți ai unui `nav`:

```demo
{
  "html": "<nav>\n\t<ul>\n\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t<li><a href=\"about.html\">About</a></li>\n\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t</ul>\n</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}",
  "tab": "css"
}
```

### Stilizarea linkurilor {#styling-the-links}

Ca să le despărțim puțin vizual, hai să adăugăm niște `padding` fiecărui link și o linie între ele, cu `border-bottom`. Dacă tot suntem aici, putem scoate sublinierea implicită a textului linkurilor cu `text-decoration`:

```demo
{
  "html": "<nav>\n\t\t\t<ul>\n\t\t\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t\t\t<li><a href=\"about.html\">About</a></li>\n\t\t\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t\t\t</ul>\n\t\t</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}\n\t\t\t\t\nnav a {\n\tborder-bottom: 1px solid #ccc;\n\tpadding: .5rem .75rem;\n\ttext-decoration: none;\n}",
  "tab": "css"
}
```

Hmmm, arată cam ciudat. Borderele nu se întind pe tot spațiul disponibil, iar pe verticală se întâmplă ceva straniu, din cauza căruia borderele se suprapun peste text. Deci ce se petrece?

Ei bine, linkurile (`a`) sunt *inline* implicit, ceea ce înseamnă că cutiile lor de conținut se întind doar cât textul pe care îl conțin. Iar elementele inline nu țin cont de padding sau margin pe axa verticală. Asta explică problemele pe care le vedem.

> Dacă punem padding-ul pe selectorul `a`, ne asigurăm că **toată zona se poate da clic**.

Am putea rezolva problema punând padding-ul și borderul pe selectorul `li`, pentru că elementele de listă sunt *block* implicit. Doar că, dacă am face asta, utilizatorii n-ar putea atinge zona cu padding ca să deschidă linkul. Aici se poate da clic doar pe linkuri. Așa că, în schimb, hai să facem pur și simplu linkurile *block*, cu proprietatea `display`:

```demo
{
  "html": "<nav>\n\t\t\t<ul>\n\t\t\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t\t\t<li><a href=\"about.html\">About</a></li>\n\t\t\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t\t\t</ul>\n\t\t</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}\n\t\t\t\t\nnav a {\n\tborder-bottom: 1px solid #ccc;\n\tdisplay: block;\n\tpadding: .5rem .75rem;\n\ttext-decoration: none;\n}",
  "tab": "css"
}
```

### Stările linkurilor {#link-states}

Acum că meniul arată bine în starea lui implicită, e momentul să ne asigurăm că linkurile arată vizual când interacționezi cu ele, stilizând stările *hover*, *focus* și *active*.

Fiindcă stările hover și focus există amândouă ca să-i spună utilizatorului că linkul e gata să primească un clic, vom folosi un selector multiplu, cu virgule, ca să le stilizăm pe amândouă la fel, cu culoare și fundal. Și vom scăpa de stilul implicit de focus cu proprietatea `outline`. La final, vom folosi pur și simplu o altă culoare de fundal pentru starea active:

```demo
{
  "html": "<nav>\n\t\t\t<ul>\n\t\t\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t\t\t<li><a href=\"about.html\">About</a></li>\n\t\t\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t\t\t</ul>\n\t\t</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}\n\t\t\t\t\nnav a {\n\tborder-bottom: 1px solid #ccc;\n\tdisplay: block;\n\tpadding: .5rem .75rem;\n\ttext-decoration: none;\n}\n\t\t\t\t\nnav a:hover, nav a:focus {\n\tbackground-color: blue;\n\tcolor: white;\n\toutline: none;\n}\n\nnav a:active {\n\tbackground-color: darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Ține mouse-ul deasupra linkurilor. Poți să-ți dai seama cum să schimbi culoarea de fundal la hover? Poți să faci borderele mai groase?

## Cum îl facem responsive {#making-it-responsive}

Acum că avem stiluri de navigare care arată bine pe mobil, putem adăuga media queries ca să creăm layouturi diferite pentru viewport-uri mai mari.

### Linkuri unul lângă altul {#side-by-side-links}

Cel mai obișnuit tipar de design e ca linkurile din meniu să stea unul lângă altul pe ecranele mai mari, așa că hai să creăm un media query în care să aplicăm noile stiluri (să încercăm de la `600px` lățime în sus) și să facem linkurile `inline-block`. Alegem asta în loc de `inline` ca să ne asigurăm că orice padding sau margin vertical se aplică în continuare.

```demo
{
  "html": "<nav>\n\t\t\t<ul>\n\t\t\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t\t\t<li><a href=\"about.html\">About</a></li>\n\t\t\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t\t\t</ul>\n\t\t</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}\n\t\t\t\t\nnav a {\n\tborder-bottom: 1px solid #ccc;\n\tdisplay: block;\n\tpadding: .5rem .75rem;\n\ttext-decoration: none;\n}\n\t\t\t\t\nnav a:hover, nav a:focus {\n\tbackground-color: blue;\n\tcolor: white;\n\toutline: none;\n}\n\nnav a:active {\n\tbackground-color: darkblue;\n}\n\n@media ( min-width: 600px ) {\n\n\tnav a {\n\t\tdisplay: inline-block;\n\t}\n\n}",
  "tab": "css"
}
```

Linkurile tot unele sub altele stau, deci ce se întâmplă? Dacă îți amintești, fiecare link e pus într-un element de listă, iar elementele de listă sunt și ele elemente block implicit. Deci va trebui să le schimbăm și pe ele. Fiindcă acum mărimea lor e dată de linkurile pe care le conțin, nu prea contează dacă le facem `inline` sau `inline-block`, dar vom alege `inline-block` doar ca să fim consecvenți:

```demo
{
  "html": "<nav>\n\t\t\t<ul>\n\t\t\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t\t\t<li><a href=\"about.html\">About</a></li>\n\t\t\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t\t\t</ul>\n\t\t</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}\n\t\t\t\t\nnav a {\n\tborder-bottom: 1px solid #ccc;\n\tdisplay: block;\n\tpadding: .5rem .75rem;\n\ttext-decoration: none;\n}\n\t\t\t\t\nnav a:hover, nav a:focus {\n\tbackground-color: blue;\n\tcolor: white;\n\toutline: none;\n}\n\nnav a:active {\n\tbackground-color: darkblue;\n}\n\n@media ( min-width: 600px ) {\n\n\tnav a {\n\t\tdisplay: inline-block;\n\t}\n\t\n\tnav li {\n\t\tdisplay: inline-block;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Prinde colțul din dreapta jos al demo-ului și redimensionează viewport-ul. Observă cum se schimbă între layoutul pentru mobil și cel cu linkurile unul lângă altul, în funcție de lățime.

Până aici, totul e bine. Dar hai să scăpăm de borderele de sub linkuri. Arată cam ciudat în layoutul ăsta:

```demo
{
  "html": "<nav>\n\t\t\t<ul>\n\t\t\t\t<li><a href=\"index.html\">Home</a></li>\n\t\t\t\t<li><a href=\"about.html\">About</a></li>\n\t\t\t\t<li><a href=\"staff.html\">Staff</a></li>\n\t\t\t\t<li><a href=\"contact.html\">Contact</a></li>\n\t\t\t</ul>\n\t\t</nav>",
  "css": "nav ul {\n\tpadding-left: 0;\n}\n\t\t\t\t\nnav li {\n\tlist-style: none;\n}\n\t\t\t\t\nnav a {\n\tborder-bottom: 1px solid #ccc;\n\tdisplay: block;\n\tpadding: .5rem .75rem;\n\ttext-decoration: none;\n}\n\t\t\t\t\nnav a:hover, nav a:focus {\n\tbackground-color: blue;\n\tcolor: white;\n\toutline: none;\n}\n\nnav a:active {\n\tbackground-color: darkblue;\n}\n\n@media ( min-width: 600px ) {\n\n\tnav a {\n\t\tborder: none;\n\t\tdisplay: inline-block;\n\t}\n\t\n\tnav li {\n\t\tdisplay: inline-block;\n\t}\n\n}",
  "tab": "css"
}
```

Gata! Un meniu de navigare responsive simplu, care urmează tipare de design obișnuite. Dacă ai vrea, ai putea schimba stările hover, focus și active în interiorul media query-ului. Sau ai putea adăuga un al doilea media query ca să schimbi și mai mult stilurile la viewport-uri și mai late. Sau ai putea crea layouturi de navigare mai creative la oricare dintre mărimi. Exemplul ăsta e aici doar ca să te pună pe drumul cel bun.
