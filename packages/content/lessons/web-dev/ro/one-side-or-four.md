O ramă de tablou e de multe ori mai lată jos decât sus, ca tabloul să arate bine. Și cutiile de pe o pagină sunt așa. Nu vrei mereu același spațiu pe fiecare parte.

## O latură pe rând

Fiecare latură are proprietatea ei:

```css preview
<style>
  .nota {
    background-color: lightyellow;
  }

  /* show */
  .nota {
    padding-top: 8px;
    padding-right: 16px;
    padding-bottom: 8px;
    padding-left: 40px;
  }
  /* /show */
</style>
<p class="nota">Sambata adu-ti propria tabla: avem doar sase.</p>
```

Sus, dreapta, jos, stânga: fiecare are valoarea ei. La fel e și pentru margin: `margin-top`, `margin-right`, `margin-bottom`, `margin-left`. Pune doar o latură, iar celelalte își păstrează ce aveau.

## Varianta scurtă

Patru rânduri sunt lungi de scris. `padding` și `margin` pot lua mai multe valori deodată:

```css
padding: 16px;                  /* toate cele patru laturi */
padding: 8px 16px;              /* sus si jos 8, stanga si dreapta 16 */
padding: 8px 16px 8px 40px;     /* sus, dreapta, jos, stanga */
```

Cu patru valori, ordinea merge în jurul cutiei ca acele ceasului, pornind de sus: sus, dreapta, jos, stânga. Ca s-o ții minte, gândește-te la ceas: pornești de la 12 și mergi spre dreapta.

Cu două valori, prima e pentru sus și jos, iar a doua pentru stânga și dreapta.

## Strică-l intenționat

Încurcă ordinea:

```css preview
<style>
  .nota {
    background-color: lightyellow;
    /* show */
    padding: 40px 8px 16px 8px;
    /* /show */
  }
</style>
<p class="nota">Sambata adu-ti propria tabla: avem doar sase.</p>
```

Voiai 40 în stânga. Dar e prima valoare, deci e **sus**: un spațiu gol mare deasupra textului și doar 8 pixeli în stânga. Când o latură arată greșit, numără ca acele ceasului: sus, dreapta, jos, stânga.

---

## Misiune: Panoul tablei cu sarcini

**Ce vei vedea**: lista de sarcini de pe `crew.html` stă pe un panou cu culoarea lui. Are puțin spațiu sus și jos, și mai mult în stânga, unde sunt numerele.

Și tabla cu sarcini ar trebui să arate ca un panou. Numerele ei sunt în stânga, așa că are nevoie de mai mult spațiu acolo.

- Lista de sarcini are un fundal pe care pagina nu-l are.
- Are cel puțin 8 pixeli de spațiu înăuntru, sus.
- Are cel puțin 8 pixeli de spațiu înăuntru, jos.
- Are cel puțin 32 de pixeli de spațiu înăuntru, în stânga.
- Are cel mult 24 de pixeli de spațiu înăuntru, în dreapta.
