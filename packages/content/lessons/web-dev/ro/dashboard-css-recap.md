Nicio teorie nouă, doar o provocare care folosește CSS-ul din partea asta: gridurile cu coloanele, părțile și rândurile lor, elementele peste mai multe celule, locul unui element în celula lui, așezarea desenată în cuvinte, `repeat()`, `minmax()` și `auto-fit`, flex sau grid, media queries și breakpoint-urile lor, întâi telefonul și poze pentru fiecare ecran.

La sfârșitul paginii de bord, poza stației și poza Pământului vin una sub alta. Pe un calculator, lângă ele e mult spațiu gol.

---

## Misiune: Galeria

**Ce vei vedea**: pe un calculator, cele două părți stau una lângă alta, fiecare cât jumătate din lățimea paginii: stația în stânga, cu poza și legenda ei la mijlocul părții ei, iar Pământul în dreapta. Pe un telefon, sunt una sub alta, ca acum.

- O cutie cu clasa `gallery` conține cele două părți, a stației și a Pământului.
- Fiecare parte e un `section`, cu titlul și figura ei.
- Cele două părți stau una lângă alta, la fel de late și pe toată lățimea galeriei, cu cel puțin 16 pixeli între ele.
- Asta cât timp fiecare parte poate avea cel puțin 300 de pixeli lățime. Mai îngust de atât, stau una sub alta.
- În partea stației, poza și legenda ei stau la mijloc pe orizontală, fiecare lată doar cât e.
- Poza Pământului e tot lată cât figura ei și tot cea pătrată pe un telefon.
- Nimic nu iese în lateral, nici pe un telefon.

Două părți de 300 de pixeli, un spațiu între ele și padding-ul paginii: calculează breakpoint-ul înainte să-l scrii.
