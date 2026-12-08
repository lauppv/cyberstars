Ai văzut că un `<p>` începe mereu pe un rând nou, dar un `<strong>` rămâne în mijlocul propoziției lui? Nu e întâmplător. Elementele HTML sunt de două feluri.

Gândește-te la un raft cu cărți. Fiecare **carte** își ia propriul loc pe raft. **Post-it-urile** dintr-o carte stau în mijlocul unei pagini, printre cuvinte. Așa sunt și elementele.

## Elemente bloc: un rând doar al lor

Un element **bloc** începe pe un rând nou. Ia toată lățimea paginii, chiar și când textul lui e scurt. De la `<h1>` la `<h6>` și `<p>` sunt blocuri:

```html preview
<h2>Gustari</h2>
<p>Mere</p>
<p>Chipsuri</p>
```

Fiecare e pe rândul lui, unul sub altul.

## Elemente inline: în rând

Un element **inline** stă într-un rând de text. E cât de lat sunt cuvintele lui și nu mută nimic pe un rând nou. `<strong>`, `<em>`, `<mark>`, `<small>`, `<sub>`, `<sup>` și `<br>` sunt inline:

```html preview
<p>Avem <mark>mere</mark>, <mark>chipsuri</mark> si <mark>suc</mark>.</p>
```

Cele trei `<mark>` stau unul lângă altul, în rândul paragrafului.

## Inline merge în bloc

Un element inline e o parte dintr-o propoziție. Așa că merge **în** bloc, ca `<strong>` în `<p>`. Un bloc nu merge într-un `<p>`: un paragraf e text, iar un titlu în el nu are sens.

## Strică-l intenționat

Încearcă să pui cele trei gustări una lângă alta, ca paragrafe:

```html preview
<p>Mere</p> <p>Chipsuri</p> <p>Suc</p>
```

Nu ajută să le scrii pe un singur rând în fișier. Fiecare `<p>` e un bloc, așa că fiecare își ia tot rândul lui. Ca să păstrezi cuvintele pe un rând, pune-le într-un singur paragraf, fiecare într-un tag inline.

---

## Misiune: Ce e la bord

**Ce vei vedea**: în About the Station, un rând care spune ce are stația, cu fiecare lucru evidențiat. De exemplu:

```text
On board: a gym, a greenhouse and a telescope.       (gym, greenhouse si telescope evidentiate)
```

Fișierul tău `index.html` are părțile lui.

- Un paragraf are cel puțin trei cuvinte sau grupuri de cuvinte evidențiate.
- Fiecare dintre ele e în propriul `<mark>`.
- Apar unul lângă altul, pe același rând.
