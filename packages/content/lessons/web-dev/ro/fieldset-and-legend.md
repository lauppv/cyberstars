Pe un formular de hârtie, deasupra răspunsurilor stă adesea o întrebare îngroșată: „De unde ați aflat de noi?”, iar sub ea câteva căsuțe de bifat. Fără întrebare, căsuțele n-au niciun sens. Pe o pagină web, un rând simplu de text deasupra căsuțelor merge pentru cei care văd pagina, dar nu pentru toată lumea.

## `<fieldset>` și `<legend>`

Un `fieldset` stă în jurul unui grup de variante, iar `legend`-ul lui e întrebarea:

```html preview
<fieldset>
  <legend>Alege o marime</legend>
  <input type="radio" id="mica" name="marime" value="S" />
  <label for="mica">Mica</label><br />
  <input type="radio" id="mare" name="marime" value="L" />
  <label for="mare">Mare</label>
</fieldset>
```

Browserul desenează un chenar în jurul grupului și scrie întrebarea în linia de sus a chenarului. Legenda vine prima, imediat după `<fieldset>`.

## Ce aude un cititor de ecran

Un cititor de ecran citește fiecare variantă cu întrebarea ei: „Alege o marime, grup. Mica, buton radio, 1 din 2.” Cel care ascultă știe despre ce e varianta, chiar dacă a sărit direct la ea.

Un formular poate avea multe grupuri. Fiecare grup primește fieldset-ul și întrebarea lui:

```html preview
<fieldset>
  <legend>Alege o marime</legend>
  <input type="radio" id="mica" name="marime" value="S" />
  <label for="mica">Mica</label><br />
  <input type="radio" id="mare" name="marime" value="L" />
  <label for="mare">Mare</label>
</fieldset>
<fieldset>
  <legend>Alege o culoare</legend>
  <input type="radio" id="rosu" name="culoare" value="rosu" />
  <label for="rosu">Rosu</label><br />
  <input type="radio" id="albastru" name="culoare" value="albastru" />
  <label for="albastru">Albastru</label>
</fieldset>
```

Două chenare, două întrebări. Ce trimite formularul nu se schimbă: un fieldset doar face un grup.

## Strică-l intenționat

Scrie întrebarea ca pe un paragraf în chenar:

```html preview
<fieldset>
  <p>Alege o marime</p>
  <input type="radio" id="mica" name="marime" value="S" />
  <label for="mica">Mica</label><br />
  <input type="radio" id="mare" name="marime" value="L" />
  <label for="mare">Mare</label>
</fieldset>
```

Cuvintele sunt în chenar, pe rândul lor, iar linia de sus a chenarului e goală. Mai rău, un cititor de ecran citește acum „Mica, buton radio” fără nicio întrebare. Doar un `legend` e întrebarea grupului.

---

## Misiune: Întrebări deasupra variantelor

**Ce vei vedea**: cele două locuri sunt într-un chenar, cu o întrebare de genul „Where would you like to sit?” în linia lui de sus. Cele trei extra sunt într-un al doilea chenar, cu întrebarea lor.

Formularul tău de rezervare are un rând de genul „Seat:” deasupra butoanelor rotunde și „Extras:” deasupra căsuțelor. Un cititor de ecran le citește ca text simplu, nu ca parte din variante.

- Cele două butoane pentru loc sunt într-un grup cu o întrebare deasupra.
- Nimic altceva nu e în grupul acela.
- Cele trei extra sunt în alt grup, cu întrebarea lui.
- Locul și extra sunt trimise în continuare ca înainte.
