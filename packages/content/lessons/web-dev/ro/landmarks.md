Într-o carte groasă, nu citești fiecare pagină ca să găsești un capitol. Te uiți în cuprins și sari acolo. Oamenii care nu pot vedea ecranul fac la fel cu o pagină web. Un **cititor de ecran**, o aplicație care citește pagina cu voce tare, poate sări de la o parte mare a paginii la următoarea.

## Repere

Părțile astea mari se numesc **repere** (în engleză, **landmarks**). Tagurile din ultimele lecții fac fiecare câte unul, iar un cititor de ecran în engleză le spune pe numele astea:

```text
<header>   banner
<nav>      navigation
<main>     main
<footer>   content info
```

Așa că, pe o pagină cu toate patru, cititorul de ecran le poate înșira, iar cel care ascultă alege unde să meargă: direct la `main`, ca să sară peste meniu, sau la `content info`, ca să găsească adresa.

Un `<div>` nu face niciun reper. O pagină făcută doar din `<div>`-uri poate arăta la fel, dar pentru un cititor de ecran e un text lung, fără capitole.

## Două meniuri, două nume

Unele pagini au două meniuri: meniul site-ului sus și câteva linkuri către părți ale paginii. Un cititor de ecran înșiră atunci „navigation” și „navigation”. Care e care?

`aria-label` îi dă unui reper un nume pe care un cititor de ecran îl spune cu voce tare:

```html preview
<nav aria-label="Meniul principal">
  <a href="index.html">Acasa</a>
  <a href="echipe.html">Echipe</a>
</nav>
<h1>Echipa noastra</h1>
<nav aria-label="Pe pagina asta">
  <a href="#jucatori">Jucatori</a>
  <a href="#meciuri">Meciuri</a>
</nav>
<h2 id="jucatori">Jucatori</h2>
<p>Ana, Mihai si Ioana.</p>
<h2 id="meciuri">Meciuri</h2>
<p>In fiecare sambata la 10:00.</p>
```

Pagina arată la fel: `aria-label` nu apare niciodată pe ecran. Dar acum un cititor de ecran spune „Meniul principal, navigation” și „Pe pagina asta, navigation”. Numele spune, în câteva cuvinte, la ce folosește meniul. Nu pune în el cuvântul „navigation”, pentru că cititorul de ecran îl spune deja.

## Strică-l intenționat

Pune numele pe un paragraf cu linkuri, nu pe un `<nav>`:

```html
<p aria-label="Pe pagina asta">
  <a href="#jucatori">Jucatori</a>
  <a href="#meciuri">Meciuri</a>
</p>
```

Un paragraf nu e un reper. Cititorul de ecran nu-l înșiră, așa că numele n-are ce numi, iar majoritatea cititoarelor de ecran nu-l spun niciodată. Un nume ajută doar pe un reper.

---

## Misiune: Nume pentru meniuri

**Ce vei vedea**: pagina arată la fel ca înainte. Un cititor de ecran în engleză înșiră pe pagina principală:

```text
banner
Main menu, navigation
main
On this page, navigation
content info
```

Fiecare pagină are un meniu în header. Pagina principală mai are două linkuri, **Jump to today** și **Visiting hours**, care duc la părți din aceeași pagină. Și ele sunt un meniu, dar nimic nu spune asta.

- Pe fiecare pagină, meniul din header are un nume pentru cititoarele de ecran.
- Pe pagina principală, cele două linkuri de salt sunt un al doilea meniu, în `<main>`.
- Al doilea meniu are propriul lui nume.
- Linkurile de salt duc în continuare la părțile lor din pagină.
