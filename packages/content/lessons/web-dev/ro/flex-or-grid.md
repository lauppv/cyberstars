Într-un sertar din bucătărie, cuțitele, furculițele și lingurile au fiecare cutiuța lor, toate într-un grid ordonat. Pe blat, borcanele stau pur și simplu pe un rând, fiecare cât e de lat, iar rândul continuă cât e loc. Ambele feluri sunt ordonate, dar pentru lucruri diferite. Flex și grid sunt la fel.

## Flex: un rând de lucruri, fiecare cu mărimea lui

Etichete pe o poză, pe un rând:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .eticheta {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 0;
    border-radius: 16px;
  }

  /* show */
  .etichete {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  /* /show */
</style>
<div class="etichete">
  <p class="eticheta">plaja</p>
  <p class="eticheta">vacanta de vara</p>
  <p class="eticheta">caine</p>
  <p class="eticheta">prieteni pe viata</p>
  <p class="eticheta">inghetata</p>
</div>
```

Fiecare etichetă e lată cât cuvintele ei. Una scurtă e mică, iar una lungă e lată. Când rândul e plin, eticheta următoare trece pe un rând nou. Flex gândește pe **o singură linie**: pune elementele unul după altul, iar fiecare își ia propriul spațiu.

## Grid: rânduri și coloane

Aceleași etichete într-un grid:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .eticheta {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 0;
    border-radius: 16px;
  }

  /* show */
  .etichete {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  /* /show */
</style>
<div class="etichete">
  <p class="eticheta">plaja</p>
  <p class="eticheta">vacanta de vara</p>
  <p class="eticheta">caine</p>
  <p class="eticheta">prieteni pe viata</p>
  <p class="eticheta">inghetata</p>
</div>
```

Acum fiecare etichetă e lată cât coloana ei, oricare i-ar fi cuvintele: „caine” primește tot atâta spațiu cât „vacanta de vara”, iar cea lungă trece pe două rânduri. Etichetele se aliniază una sub alta. Gridul gândește în **rânduri și coloane deodată**: întâi celulele, apoi elementele din ele.

## Cum alegi

Întreabă-te: trebuie lucrurile să se alinieze pe coloane, unul sub altul?

- Nu, doar vin unul după altul, fiecare cât e de mare: un meniu, etichete, butoane pe un rând. Asta e flex.
- Da, fac un tabel de cutii: carduri, un calendar, părțile unei pagini. Asta e grid.

O pagină le folosește des pe amândouă: un grid pentru părțile ei mari și flex în una dintre ele.

## Strică-l intenționat

Fă din meniul unei pagini un grid cu `repeat(5, 1fr)` și dă-i un link scurt, ca „FAQ”, și unul lung, ca „Programul de vizită”. Fiecare link primește același spațiu, așa că „FAQ” stă singur într-o cutie lată, iar „Programul de vizită” trece pe două rânduri. Nimic dintr-un meniu nu trebuie să se alinieze pe coloane: flex i-ar da fiecărui link spațiul de care are nevoie.

---

## Misiune: Cine e de serviciu

**Ce vei vedea**: lângă numărătoarea inversă, un panou cu un titlu ca „On duty today” și numele celor din echipaj care sunt de serviciu, fiecare într-o cutie mică, rotunjită, lată cât numele:

```text
The countdown           On duty today
[countdown]             (Vega) (Orion) (Lyra) (Altair)
                        (Nova) (Rigel)
```

Echipajul vrea să vadă repede cine e de serviciu azi, lângă numărătoarea inversă.

- Adaugă un panou nou cu id-ul `duty-panel`.
- Are un titlu și o listă cu id-ul `on-duty`, cu câte un element de listă pentru fiecare nume.
- Numele sunt cele șase din exemplu, în ordinea asta: Vega, Orion, Lyra, Altair, Nova și Rigel. Lecțiile de mai încolo se bazează pe ele.
- Panoul celor de serviciu stă lângă panoul numărătorii inverse, în dreapta lui, sub ultima lansare.
- Numele stau unul lângă altul, fără buline.
- Fiecare nume e într-o cutie cu propriul fundal, lată doar cât numele.
- Când nu mai e loc, numele următor trece pe un rând nou.

Panourile sunt un grid, iar numele dintr-un panou sunt un rând.
