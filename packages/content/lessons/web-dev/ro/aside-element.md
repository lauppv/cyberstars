Într-un manual de școală, lângă textul lung despre o țară, e de multe ori o cutie mică: capitala, câți oameni trăiesc acolo, cel mai lung râu. Poți citi textul fără ea. Dar când vrei doar un număr, cutia ți-l găsește într-o secundă. Cutia aia e un **aside**.

## `<aside>`

`<aside>` conține ceva de lângă textul principal. Merge cu textul, dar textul are sens și fără el: o cutie cu date pe scurt, un sfat, linkuri de citit mai departe.

```html preview
<main>
  <article>
    <h1>Echipa Scolii Nord</h1>
    <p>Echipa noastra de fotbal joaca in fiecare sambata. Anul asta am castigat sase meciuri si am pierdut doua.</p>
  </article>
  <aside>
    <h2>Pe scurt</h2>
    <ul>
      <li>Jucatori: 14</li>
      <li>Antrenor: Ioana Radu</li>
      <li>Meciuri acasa: sambata, 10:00</li>
    </ul>
  </aside>
</main>
```

Deocamdată, datele apar sub articol. O lecție de mai încolo le pune lângă el, cu CSS.

Și un aside e un reper. Un cititor de ecran îl numește **complementary**: ceva în plus, care merge cu pagina. Cel care ascultă poate sări peste el și tot primește toată povestea.

## În articol sau lângă el?

Un aside dintr-un `<article>` merge doar cu articolul ăla. Un aside de lângă articol, în `<main>`, merge cu toată pagina. O cutie cu date de lângă articol, ca mai sus, se poate pune ușor și alături de el mai târziu, pe un ecran lat.

## Strică-l intenționat

Mută rezultatele echipei în aside:

```html preview
<main>
  <article>
    <h1>Echipa Scolii Nord</h1>
    <p>Echipa noastra de fotbal joaca in fiecare sambata.</p>
  </article>
  <aside>
    <p>Anul asta am castigat sase meciuri si am pierdut doua.</p>
    <p>Antrenor: Ioana Radu</p>
  </aside>
</main>
```

Pagina arată aceleași cuvinte. Dar cine sare peste aside nu află niciodată cum a mers sezonul, iar asta era știrea. În aside merge doar ce cititorul ar putea sări.

---

## Misiune: Pe scurt

**Ce vei vedea**: sub articolul despre seră, o cutie mică:

```text
Facts
Plants: 4 kinds
Light: 16 hours a day
Water: 60 liters a day
Warmth: 24 °C
```

Datele ecluzei sunt: 2 uși, 4 costume spațiale, 15 minute ca să se scoată aerul, 3 m lungime.

Cele două pagini ale tale din wiki au articolele lor. Un cititor grăbit vrea numerele, fără să citească fiecare parte.

- Pe fiecare pagină din wiki, o cutie cu date cu clasa `fact-box` vine după articol, în `<main>`.
- E lângă text, nu face parte din el.
- Fiecare cutie cu date are un titlu mic.
- Fiecare cutie cu date are cel puțin trei date scurte despre subiectul ei.
