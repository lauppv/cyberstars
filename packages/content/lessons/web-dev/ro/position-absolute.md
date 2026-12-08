Pe un telefon, iconița unei aplicații arată uneori un mic cerc roșu cu un număr: 3 mesaje noi. Oricum ar arăta iconița, cercul stă în colțul ei din dreapta sus, mereu în același loc.

## `position: absolute`

`position: absolute` scoate un element din locul lui. Celelalte închid golul, ca și cum n-ar fi acolo. Apoi `top`, `right`, `bottom` și `left` spun unde merge într-o cutie: cât de departe de fiecare margine a cutiei ăleia.

```css preview
<style>
  .card {
    width: 220px;
    padding: 16px;
    background-color: lightyellow;
    border: 2px solid goldenrod;
  }
  .numar {
    background-color: crimson;
    color: white;
    padding: 2px 8px;
    border-radius: 10px;
  }
  /* show */
  .card {
    position: relative;
  }
  .numar {
    position: absolute;
    top: 8px;
    right: 8px;
  }
  /* /show */
</style>
<div class="card">
  <h2>Clubul de sah</h2>
  <span class="numar">3 noi</span>
  <p>Partide in fiecare marti dupa scoala.</p>
</div>
```

„3 noi” stă în colțul din dreapta sus al cardului: la 8 pixeli de partea lui de sus și la 8 pixeli de marginea lui din dreapta. Titlul și textul închid golul, ca și cum semnul n-ar fi acolo.

## Care cutie?

`top: 8px` față de ce? Față de cea mai apropiată cutie din jurul elementului care are propriul `position`. Asta e treaba lui `position: relative` de pe card. Fără `top` și fără `left`, cardul nu se mișcă. Dar acum e cutia de la care măsoară „3 noi”.

Apasă **Vezi tot codul** și schimbă lățimea cardului în 300px. Semnul urmează colțul: măsoară de la card, oricare i-ar fi mărimea.

## Strică-l intenționat

Scoate `position: relative` de pe card:

```css preview
<style>
  .card {
    width: 220px;
    padding: 16px;
    background-color: lightyellow;
    border: 2px solid goldenrod;
  }
  .numar {
    background-color: crimson;
    color: white;
    padding: 2px 8px;
    border-radius: 10px;
  }
  /* show */
  .numar {
    position: absolute;
    top: 8px;
    right: 8px;
  }
  /* /show */
</style>
<div class="card">
  <h2>Clubul de sah</h2>
  <span class="numar">3 noi</span>
  <p>Partide in fiecare marti dupa scoala.</p>
</div>
```

Semnul iese din card și se duce în colțul din dreapta sus al întregii pagini. Nicio cutie din jurul lui nu are un `position`, așa că măsoară de la pagina însăși.

---

## Misiune: În colț

**Ce vei vedea**: pe `wiki.html`, insigna New stă în colțul din dreapta sus al intrării Tools & Spare Parts, în ea. Pe un telefon, intrarea e mai îngustă, iar insigna e tot în colțul ei.

Insigna ta New stă lângă cuvintele titlului Tools & Spare Parts. Pe o intrare de pe prima pagină a wiki-ului, un colț e un loc mai bun pentru ea. E mereu în același loc, oricât de lung ar fi titlul.

- Insigna New stă în colțul din dreapta sus al intrării ei (`article`-ul ei).
- E la cel mult 24 de pixeli de marginea de sus a intrării și de marginea ei din dreapta și nu iese din ea.
- Rămâne în colțul intrării ei, oricare ar fi mărimea intrării.
- Testele încearcă intrări cu alte texte, scurte și lungi, pe un calculator și pe un telefon.

Insigna măsoară de la intrarea ei doar dacă intrarea are propriul `position`.
