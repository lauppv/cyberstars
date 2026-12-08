Într-o poză de clasă, toată lumea stă pe un rând. Mihai vrea să fie văzut, așa că face un pas mic în față. Nimeni altcineva nu se mișcă. Locul lui din rând rămâne gol și e tot al lui. Doar Mihai și-a schimbat locul în care stă.

CSS poate face la fel: mută puțin un element din locul lui și lasă tot restul unde era.

## `position: relative`

Browserul pune fiecare element după cel dinaintea lui: cuvintele unul după altul pe un rând, cutiile una sub alta. Ăsta e locul propriu al elementului.

`position: relative` lasă un element să iasă din locul lui cu câțiva pixeli. `top`, `left`, `bottom` și `right` spun cât de departe:

```css preview
<style>
  .reducere {
    background-color: crimson;
    color: white;
    padding: 2px 6px;
    font-size: 0.75rem;
  }
  /* show */
  .reducere {
    position: relative;
    top: -6px;
  }
  /* /show */
</style>
<p>Pulover albastru: 120 de lei <span class="reducere">Reducere</span></p>
<p>Fular rosu: 60 de lei</p>
```

Semnul Reducere stă cu 6 pixeli mai sus decât cuvintele de lângă el. Prețul și fularul de sub el rămân unde erau. Încearcă `-12px` în celulă: se mută doar semnul, mai sus.

## În ce parte merge

`top: 6px` înseamnă „la 6 pixeli de partea de sus a locului lui”, așa că elementul merge **în jos**. Ca să urce, numărul primește un minus: `top: -6px`. La fel, `left: 20px` îl împinge de la stânga, așa că merge **la dreapta**.

```css preview
<style>
  .jucator {
    display: inline-block;
    width: 70px;
    padding: 8px;
    background-color: steelblue;
    color: white;
    text-align: center;
  }
  /* show */
  .capitan {
    position: relative;
    top: 20px;
    left: 20px;
  }
  /* /show */
</style>
<p>
  <span class="jucator">Ana</span>
  <span class="jucator capitan">Mihai</span>
  <span class="jucator">Ioana</span>
</p>
<p>Urmatorul meci: sambata la 10:00.</p>
```

Cutia lui Mihai coboară 20 de pixeli și se mută 20 de pixeli la dreapta. Acum acoperă o parte din cutia Ioanei și din rândul de sub ea. Uită-te la golul dintre Ana și Mihai: e tot locul lui Mihai. Nimeni nu i-a făcut loc și nimeni nu i-a luat locul.

## Un margin îi mută pe ceilalți

Uită-te la același lucru cu un margin, pe care îl știi deja:

```css preview
<style>
  .jucator {
    display: inline-block;
    width: 70px;
    padding: 8px;
    background-color: steelblue;
    color: white;
    text-align: center;
  }
  /* show */
  .capitan {
    margin-top: 20px;
    margin-left: 20px;
  }
  /* /show */
</style>
<p>
  <span class="jucator">Ana</span>
  <span class="jucator capitan">Mihai</span>
  <span class="jucator">Ioana</span>
</p>
<p>Urmatorul meci: sambata la 10:00.</p>
```

Un margin adaugă spațiu în jurul cutiei lui Mihai, așa că tot ce e în jurul ei se mută. Tot rândul coboară, Ioana se mută la dreapta, iar rândul de sub ei coboară și el. Cu `position: relative`, se mută doar Mihai. De asta îl folosești: o mutare mică, ce nu schimbă nimic altceva.

## Strică-l intenționat

Scoate `top` și păstrează doar `position: relative`:

```css preview
<style>
  .reducere {
    background-color: crimson;
    color: white;
    padding: 2px 6px;
    font-size: 0.75rem;
  }
  /* show */
  .reducere {
    position: relative;
  }
  /* /show */
</style>
<p>Pulover albastru: 120 de lei <span class="reducere">Reducere</span></p>
<p>Fular rosu: 60 de lei</p>
```

Semnul Reducere nu se mișcă. `position: relative` doar permite mutarea; `top`, `left`, `bottom` sau `right` o fac. Acum adaugă `top: 6px`, fără minus: semnul coboară, mai jos decât cuvintele.

---

## Misiune: Ceva nou

**Ce vei vedea**: titlul intrării Tools & Spare Parts se termină cu o insignă mică pe care scrie `New`, în culorile tale. Stă puțin mai sus decât cuvintele titlului, ca un abțibild.

Prima pagină a wiki-ului tău, `wiki.html`, înșiră trei intrări. Cea mai nouă e Tools & Spare Parts, iar cititorii ar trebui să vadă imediat că e nouă.

- Titlul intrării Tools & Spare Parts se termină cu un `span` cu clasa `badge` pe care scrie `New`.
- Cuvintele ei se citesc ușor pe fundalul ei: un contrast de cel puțin 4.5:1.
- Insigna urcă puțin din locul ei, așa că stă mai sus decât cuvintele de lângă ea.
- Nimic altceva de pe pagină nu se mișcă.
- Testele pun insigna și într-un alt titlu. Urcă la fel și acolo, așa că stilizeaz-o după clasa ei.

`top` împinge de sus, așa că elementul coboară. Ca să urce, numărul are nevoie de un minus.
