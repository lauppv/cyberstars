Pe un afiș, cele mai importante cuvinte sunt groase și apăsate. Un citat e înclinat într-o parte. Un titlu mare e uneori scris cu MAJUSCULE. Aceleași litere și același font, doar scrise altfel. CSS-ul are câte o proprietate pentru fiecare dintre ele.

## `font-weight`: gros sau subțire

```css preview
<style>
  /* show */
  .evidentiat {
    font-weight: bold;
  }

  h2 {
    font-weight: normal;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
<p class="evidentiat">Partidele incep fix la cinci.</p>
```

`bold` face literele groase, iar `normal` le ia grosimea. Titlurile sunt îngroșate pentru că le îngroașă browserul. `normal` schimbă asta.

Poți folosi și numere, de la `100` (foarte subțire) la `900` (foarte gros). `400` e la fel ca `normal`, iar `700` e la fel ca `bold`. Multe fonturi au doar aceste două.

## `font-style`: litere înclinate

```css preview
<style>
  /* show */
  .citat {
    font-style: italic;
  }
  /* /show */
</style>
<p>Bunicul meu zice mereu:</p>
<p class="citat">Gandeste de doua ori, muta o data.</p>
```

`italic` face literele să se încline într-o parte. `normal` le face din nou drepte, de exemplu pe un `<em>` pe care nu-l vrei înclinat.

Ține minte: `<strong>` și `<em>` spun ce **înseamnă** textul. Proprietățile astea schimbă doar cum **arată**. Un titlu pe care îl vrei mai subțire e tot un titlu.

## `text-transform`: majuscule

```css preview
<style>
  /* show */
  h3 {
    text-transform: uppercase;
  }
  /* /show */
</style>
<h3>Sah</h3>
<p>Joc cu bunicul in fiecare duminica.</p>
```

`uppercase` arată fiecare literă ca majusculă. `lowercase` arată litere mici. `capitalize` face prima literă a fiecărui cuvânt majusculă. Textul din HTML-ul tău nu se schimbă, doar cum apare. E mai bine decât să scrii cu majuscule: screen reader-ele citesc uneori cuvintele scrise cu majuscule literă cu literă.

## Strică-l intenționat

Scrie greșit valoarea:

```css preview
<style>
  /* show */
  h3 {
    text-transform: upper;
  }
  /* /show */
</style>
<h3>Sah</h3>
<p>Joc cu bunicul in fiecare duminica.</p>
```

CSS-ul nu știe valoarea `upper`, așa că aruncă declarația, iar titlul rămâne cum l-ai scris. Valoarea e `uppercase`, dintr-un cuvânt.

---

## Misiune: Plăcuțe și etichete

**Ce vei vedea**: MORNING SHIFT și NIGHT SHIFT cu majuscule și neîngroșate, ca niște plăcuțe mici pe o ușă. Adresa e înclinată, ca o notiță scrisă de mână.

- Titlurile turelor apar cu majuscule.
- Titlurile turelor nu sunt îngroșate.
- Adresa e înclinată (italic).
