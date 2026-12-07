Pe o fișă de rețetă scrie pentru ce fel de mâncare e, apoi o listă cu ce pui în ea: „Clătite: 2 ouă, o cană de lapte, puțină sare”. O regulă CSS e construită la fel: pentru ce e, apoi o listă cu cum arată.

Cuvinte noi în lecția asta:

| Cuvânt      | Ce înseamnă                                                    |
| ----------- | -------------------------------------------------------------- |
| selector    | Partea dintr-o regulă care spune pentru ce elemente e.         |
| proprietate | Un lucru pe care îl poți schimba, cum ar fi culoarea textului. |
| valoare     | Ce pui în proprietate, cum ar fi `teal`.                       |
| declarație  | O proprietate cu valoarea ei: `color: teal;`.                  |

## Părțile unei reguli

```css preview
<style>
  /* show */
  h2 {
    color: teal;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<h2>Jocuri de masa</h2>
<p>Sah, Monopoly si carti.</p>
<h2>Jocuri video</h2>
<p>Doar in weekend.</p>
```

- `h2` e **selectorul**: pentru ce elemente e regula. Numele unui tag alege toate elementele de felul ăla, așa că regula asta e pentru orice `h2`.
- Între `{` și `}` vin **declarațiile**: cum arată elementele alea.
- O declarație e o **proprietate**, `color`, apoi `:`, apoi **valoarea** ei, `teal`, și un `;` la final.

O proprietate e un lucru pe care îl poți schimba: culoarea textului, mărimea lui, fontul lui. Valoarea spune în ce să-l schimbi.

## Mai multe declarații într-o regulă

O regulă poate spune multe lucruri despre elementele ei, câte o declarație pe fiecare rând:

```css preview
<style>
  /* show */
  h2 {
    color: teal;
    text-decoration: underline;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<h2>Jocuri de masa</h2>
<p>Sah, Monopoly si carti.</p>
<h2>Jocuri video</h2>
<p>Doar in weekend.</p>
```

Acum orice `h2` e teal **și** subliniat. `text-decoration` trage o linie pe text: `underline` sub el, `line-through` prin mijloc și `none` pentru nicio linie.

Schimbă ordinea celor două rânduri și nu se schimbă nimic. Amândouă sunt despre `h2` și nu se bat între ele.

## Comentarii în CSS

Și CSS-ul are comentarii, dar arată altfel decât comentariile din HTML:

```css preview
<style>
  /* show */
  /* Titlurile fiecarei parti */
  h2 {
    color: teal;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<h2>Jocuri de masa</h2>
<p>Sah, Monopoly si carti.</p>
<h2>Jocuri video</h2>
<p>Doar in weekend.</p>
```

Tot ce e între `/*` și `*/` e o notiță pentru tine.

## Strică-l intenționat

Lasă deoparte un `;`:

```css preview
<style>
  /* show */
  h2 {
    color: teal
    text-decoration: underline;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<h2>Jocuri de masa</h2>
<p>Sah, Monopoly si carti.</p>
<h2>Jocuri video</h2>
<p>Doar in weekend.</p>
```

Browserul citește `teal text-decoration: underline` ca valoare pentru `color`. Asta n-are sens, așa că aruncă toată declarația. Titlurile tale își pierd culoarea **și** sublinierea. Nu vezi nicio eroare nicăieri. Când un stil nu merge, caută mai întâi un `;` sau un `:` lipsă.

---

## Misiune: Titlurile părților

**Ce vei vedea**: About the Station, Today on Board, Visiting Hours și Station Rules apar toate în aceeași culoare, fiecare cu o linie dedesubt.

`style.css`-ul tău îi dă o culoare celui mai mare titlu. Acum dă-le și titlurilor părților propriul lor aspect.

- Orice `<h2>` are o culoare aleasă de tine.
- Orice `<h2>` e subliniat.
