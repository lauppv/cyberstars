Deschide o carte veche de povești. Prima literă dintr-un capitol e adesea uriașă și decorată și ocupă mai multe rânduri. Iar într-o listă frumoasă, buletele pot avea altă culoare decât cuvintele. CSS-ul poate stiliza și bucățile astea mici, cu mai multe pseudo-elemente.

## `::first-letter`

```css preview
<style>
  /* show */
  .poveste::first-letter {
    font-size: 2em;
    color: gold;
  }
  /* /show */
</style>
<p class="poveste">A fost odata ca niciodata o statie mica ce se rotea in jurul Pamantului, iar in ea locuiau sase oameni, cu o sera plina de rosii.</p>
<p>Sfarsit.</p>
```

Prima literă a fiecărui paragraf `.poveste` e de două ori mai mare, aurie. Restul paragrafului nu se schimbă. `2em` înseamnă „de două ori mărimea textului acestui element”.

## `::marker`

Buleta sau numărul unui element de listă e **markerul** lui:

```css preview
<style>
  /* show */
  .meniu li::marker {
    color: gold;
  }
  /* /show */
</style>
<ul class="meniu">
  <li>Acasa</li>
  <li>Jocuri</li>
  <li>Membri</li>
</ul>
```

Buletele devin aurii, iar cuvintele elementelor își păstrează culoarea lor.

## `::placeholder`

Încă unul îl vei folosi curând. Într-un formular, o căsuță în care scrii poate arăta un indiciu gri, de genul „Numele tău”, până începi să scrii. Indiciul ăla e **placeholder**-ul ei, iar `::placeholder` îl stilizează. Formularele le vei cunoaște într-o parte următoare.

## Strică-l intenționat

Folosește un singur `:`:

```css preview
<style>
  /* show */
  .poveste:first-letter {
    font-size: 2em;
  }
  /* /show */
</style>
<p class="poveste">A fost odata ca niciodata o statie mica ce se rotea in jurul Pamantului, iar in ea locuiau sase oameni, cu o sera plina de rosii.</p>
<p>Sfarsit.</p>
```

Tot merge. CSS-ul vechi folosea un singur `:`, iar browserele încă îl acceptă pentru câteva dintre ele. Dar regula e: două pentru pseudo-elemente, bucățile, și unul pentru pseudo-clase, stările ca `:hover`. Dacă scrii două, le ții mai ușor separat în minte.

---

## Misiune: Mici retușuri

**Ce vei vedea**: pe `crew.html`, buletele listei echipajului sunt aurii. Pe `schedule.html`, prima literă a introducerii e cel puțin de două ori mai mare decât restul.

Două mici retușuri pentru site.

- Markerele listei echipajului (`#crew`) sunt `#ffd166`.
- Numele din lista echipajului își păstrează culoarea lor.
- Prima literă a paragrafului de imediat după cel mai mare titlu al orarului e cel puțin de două ori mai mare decât textul paragrafului.
