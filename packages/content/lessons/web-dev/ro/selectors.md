La școală, unele ore sunt în sala de sport, altele în laborator și altele în clasă. În orar nu vezi care e care. Așa că profesorul pune un abțibild colorat pe fiecare fel: roșu pentru sala de sport, verde pentru laborator. Tot ce are abțibild roșu merge împreună, oriunde ar fi în săptămână.

În HTML, abțibildul ăla e o **clasă**.

## Dă-le elementelor o clasă

`class` e un atribut pe care îl poți pune pe orice element. Valoarea lui e un nume ales de tine:

```html preview
<p class="sfat">Adu apa la fiecare partida.</p>
<p>Clubul se intalneste martea.</p>
<p class="sfat">Vino cu zece minute mai devreme.</p>
```

Cele două sfaturi au acum aceeași clasă, `sfat`. Pagina arată la fel. O clasă e doar o etichetă, până o folosește CSS-ul.

## Stil pentru o clasă

În CSS, alegi o clasă cu un **punct** în fața numelui ei:

```css preview
<style>
  /* show */
  .sfat {
    color: darkgreen;
  }
  /* /show */
</style>
<p class="sfat">Adu apa la fiecare partida.</p>
<p>Clubul se intalneste martea.</p>
<p class="sfat">Vino cu zece minute mai devreme.</p>
```

`p` ar alege toate paragrafele. `.sfat` alege doar elementele cu clasa `sfat`, oricare ar fi tag-ul lor. Și un titlu cu `class="sfat"` ar fi verde.

Multe elemente pot avea aceeași clasă, și tocmai asta e ideea. O singură regulă le dă stil tuturor. Iar un sfat nou are nevoie doar de `class="sfat"` ca să arate ca celelalte.

Numele unei clase nu are spații. De obicei îl scrii cu litere mici, cu `-` între cuvinte: `class="sfat-club"`.

## Strică-l intenționat

Uită punctul:

```css preview
<style>
  /* show */
  sfat {
    color: darkgreen;
  }
  /* /show */
</style>
<p class="sfat">Adu apa la fiecare partida.</p>
<p>Clubul se intalneste martea.</p>
<p class="sfat">Vino cu zece minute mai devreme.</p>
```

Fără punct, browserul caută un **tag** numit `<sfat>`. Nu există, așa că nimic nu e verde. Iar în HTML e invers: clasa o scrii **fără** punct, `class="sfat"`, niciodată `class=".sfat"`.

---

## Misiune: Avertismentele ies în evidență

**Ce vei vedea**: ambele avertismente apar într-o culoare pe care celelalte paragrafe n-o au, cum ar fi roșu închis.

Pagina ta are două avertismente: cel despre trapă din Today on Board și cel despre ecusoane din Visiting Hours. Fă-le să arate ca niște avertismente.

- Ambele paragrafe cu avertismente au clasa `warning`. Lecțiile următoare folosesc numele ăsta.
- Paragrafele cu clasa `warning` au o culoare pe care celelalte paragrafe n-o au.
