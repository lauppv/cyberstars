Când îți devine un tricou prea mic? Nu la a 12-a aniversare și nici la o mărime scrisă într-un tabel. E prea mic în ziua în care nu-ți mai vine. Afli asta probându-l. Lățimea la care o pagină are nevoie de altă așezare merge la fel.

## Un breakpoint

Lățimea dintr-un media query se numește **breakpoint**: punctul în care pagina „se strică” și are nevoie de alte reguli. Ce număr ar trebui să fie?

Poate vrei să alegi lățimea unui telefon, ca 375, sau a unei tablete, ca 768. Dar sunt sute de telefoane și tablete și fiecare e puțin altfel. Iar pe un calculator, oamenii fac ferestre de orice lățime.

Așa că nu întreba „cât de lat e un telefon?”. Întreabă „la ce lățime pagina mea nu mai arată bine?”.

## Cum îl găsești

Iată o pagină cu un text și o cutie cu date, una lângă alta:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .articol,
  .date {
    background-color: #1e3a5f;
    padding: 16px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 12px;
  }
  /* /show */
</style>
<div class="pagina">
  <p class="articol">Echipa noastra de fotbal a castigat cupa orasului. Finala a fost grea: am fost condusi cu 1 la 0 pana in ultimele zece minute. Apoi Radu a dat doua goluri si toata lumea a fugit pe teren.</p>
  <p class="date">Goluri: 2. Jucatori: 11. Fani: 300.</p>
</div>
```

Fă panoul previzualizării mai îngust, încet, și uită-te la cutia cu date. La o anumită lățime devine atât de subțire încât „Jucatori: 11.” se rupe în bucăți. Acolo se strică pagina asta. Să zicem că se întâmplă când cutia cu date devine mai îngustă de vreo 140 de pixeli. Cutia cu date e o treime din spațiu, așa că asta înseamnă o pagină de vreo 450 de pixeli. Breakpoint-ul tău e 450, oricare telefon ar fi ăla.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .articol,
  .date {
    background-color: #1e3a5f;
    padding: 16px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 12px;
  }

  @media (max-width: 450px) {
    .pagina {
      grid-template-columns: 1fr;
    }
  }
  /* /show */
</style>
<div class="pagina">
  <p class="articol">Echipa noastra de fotbal a castigat cupa orasului. Finala a fost grea: am fost condusi cu 1 la 0 pana in ultimele zece minute. Apoi Radu a dat doua goluri si toata lumea a fugit pe teren.</p>
  <p class="date">Goluri: 2. Jucatori: 11. Fani: 300.</p>
</div>
```

## Cum calculezi numărul

Poți și calcula breakpoint-ul. Să zicem că două coloane una lângă alta au nevoie fiecare de 300 de pixeli, cu un spațiu de 20 între ele. Împreună, asta înseamnă 300 + 20 + 300 = 620 de pixeli de conținut. Adaugă padding-ul paginii pe ambele părți și ai lățimea ferestrei la care cele două încă încap. Cu un pixel mai puțin, ar trebui să treacă una sub alta.

## Strică-l intenționat

Alege un breakpoint prea mic: 300. Între 300 și 450 de pixeli, cutia cu date e din nou o fâșie subțire, iar media query-ul încă n-a început. Alege unul prea mare, ca 900, iar o fereastră lată, cu mult spațiu, arată o singură coloană, cu rânduri lungi și goale. Un breakpoint prea devreme și unul prea târziu arată la fel de stricat. Încearcă lățimile din jurul lui.

---

## Misiune: Lățimea la care video-urile devin mici

**Ce vei vedea**: într-o fereastră lată de 800 de pixeli, camera de pe rampă și ultima lansare stau una lângă alta, fiecare panou de cel puțin 360 de pixeli lățime. Într-o fereastră lată de 760 de pixeli, toate panourile stau unul sub altul.

Video-urile unul lângă altul arată bine până când fiecare panou devine mai îngust de 360 de pixeli. Sub atât, sunt prea mici ca să te uiți la ele.

- Calculează singur breakpoint-ul.
- Panourile stau unul lângă altul cât timp fiecare dintre cele două panouri video poate avea cel puțin 360 de pixeli lățime.
- Mai îngust de atât, panourile stau unul sub altul.
- Nimic nu iese în lateral.

Pagina are 16 pixeli de padding pe fiecare parte, iar panourile au propriul spațiu între ele.
