Uită-te la lista de mesaje de pe telefon. Un mesaj lung nu ocupă trei rânduri. Vezi începutul, apoi „...”, și atingi ca să citești restul. Acel „...” se numește **ellipsis**, adică puncte de suspensie, iar CSS-ul le poate desena.

## Trei rânduri împreună

```css preview
<style>
  .card {
    width: 200px;
    padding: 8px;
    background-color: lightyellow;
  }

  /* show */
  .titlu {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* /show */
</style>
<div class="card">
  <p class="titlu">Un titlu foarte lung care nu incape</p>
  <p>De Ana Popescu</p>
</div>
```

Fiecare rând face o treabă:

- `white-space: nowrap`: nu trece niciodată pe al doilea rând. Textul rămâne pe un rând, oricât de lung ar fi;
- `overflow: hidden`: taie ce nu încape în lățimea cutiei;
- `text-overflow: ellipsis`: acolo unde e tăiat textul, arată `...`.

Ai nevoie de toate trei. Fără `nowrap`, textul trece pe rânduri noi și nu se taie nimic. Fără `hidden`, rândul pur și simplu iese din cutie. Fără `ellipsis`, textul se oprește brusc, la o margine, în mijlocul unei litere.

Cutia are nevoie de o lățime peste care să nu poată crește, cum au cardurile tale. Atunci are o margine unde se poate tăia textul.

## Când să-l folosești

Folosește-l pentru etichete scurte într-un spațiu mic: un nume pe un card, un nume de fișier, un element de meniu. Nu pentru text adevărat: un paragraf tăiat după un rând e un paragraf pe care nu-l poate citi nimeni. Textul întreg e tot în HTML, așa că un screen reader îl citește pe tot.

## Strică-l intenționat

Lasă deoparte `white-space: nowrap`. Un nume lung trece pur și simplu pe al doilea rând și nu apare niciun `...`, pentru că nimic nu e prea lung pentru cutie. Apoi pune `nowrap` la loc și lasă deoparte `overflow: hidden`. Acum numele iese direct din card, peste cardul următor.

---

## Misiune: Nume lungi

**Ce vei vedea**: pe `crew.html`, un nume lung rămâne pe un rând și se termină cu `...` acolo unde ajunge la marginea cardului. Cardul își păstrează mărimea.

Un membru al echipajului cu un nume lung, cum ar fi „Maximiliana Ostrowski-Lindqvist”, ar împinge numele de pe cardul lui pe două sau trei rânduri.

- Un nume de pe un card rămâne mereu pe un rând.
- Un nume prea lung pentru card e tăiat la marginea cardului, cu `...`.
