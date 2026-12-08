Nicio teorie nouă, doar o provocare care folosește CSS-ul din partea asta: flex (unul lângă altul, un rând nou, creșterea, o mărime de pornire, unde stau elementele) și position (un loc într-o cutie, cine e deasupra), cu ce știi despre culori și contrast.

Deschide un site de știri pe un calculator. De multe ori, o poză stă lângă primele rânduri ale articolului. Are o **legendă** scurtă (câteva cuvinte despre poză) scrisă chiar pe poză, de-a lungul marginii ei de jos. Pe un telefon nu e loc lângă poză, așa că textul trece sub ea.

De data asta, nimeni nu-ți spune ce proprietate merge pe ce cutie. Uită-te cum trebuie să arate pagina și hotărăște singur ce cutie primește ce proprietate. Dacă ceva ajunge într-un loc ciudat, inspectează-l: browserul desenează cutia acolo unde e de fapt.

---

## Misiune: O poză cu legendă

**Ce vei vedea**: pe un calculator, poza stă în stânga, iar cele două propoziții stau lângă ea. Pe poză, de-a lungul marginii ei de jos, o etichetă mică spune ceva ca `Seen from a supply ship`, în culorile ei. Pe un telefon, poza stă deasupra propozițiilor.

Pagina ta principală, `index.html`, începe cu poza stației. Pe un calculator, ea stă singură pe rândul ei, cu spațiu gol în dreapta, iar cele două propoziții vin după ea.

Întâi HTML-ul:

- Pune poza într-un `div` cu clasa `photo`: cutia pozei.
- După poză, în același `div`, adaugă legenda: un `span` cu clasa `caption`.
- Pune cele două propoziții de sub poză (despre Pământ și despre cei șase oameni) într-un `div` cu clasa `welcome-text`.
- Pune ambele `div`-uri încă într-un `div`, cu clasa `welcome`.

Apoi aspectul:

- Legenda stă în cutia pozei, de-a lungul marginii ei de jos.
- Legenda are propriul fundal, iar cuvintele ei se citesc ușor pe el: un contrast de cel puțin 4.5:1.
- Pe un calculator, cutia pozei stă în stânga propozițiilor, cu cel puțin 16 pixeli între ele.
- Pe un telefon (lat de 375 de pixeli), cutia pozei stă deasupra propozițiilor și nimic nu iese în lateral.
- Cutia pozei se termină unde se termină poza ei, chiar și lângă un text lung, așa că legenda rămâne pe poză. Testele încearcă și alte poze, cu alte propoziții, scurte și lungi.
- Când pagina se derulează, headerul rămâne deasupra pozei și a legendei ei.
- Restul merge în continuare: cardurile wiki-ului trec pe un rând nou când nu mai e loc, cutia cu date vine prima pe paginile din wiki, iar Back to top așteaptă în colțul lui.

Pe un rând, un element crește până la înălțimea celui mai înalt, dacă nu spui altceva.
