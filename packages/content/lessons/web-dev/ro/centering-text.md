Acum știi două feluri de a pune lucruri la mijloc: `text-align: center` și `margin: 0 auto`. Sună ca același lucru. Nu sunt, iar oamenii le încurcă foarte des în CSS.

Gândește-te la un raft. `margin: 0 auto` mută **raftul** la mijlocul peretelui. `text-align: center` mută **cărțile** la mijlocul raftului.

## `text-align` centrează ce e înăuntru

`text-align: center` se pune pe o cutie. Centrează **rândurile de text și elementele inline din ea**. Cutia în sine nu se mișcă:

```css preview
<style>
  .linkuri {
    background-color: lightyellow;
  }

  /* show */
  .linkuri {
    text-align: center;
  }
  /* /show */
</style>
<p class="linkuri"><a href="a.html">Unu</a> <a href="b.html">Doi</a></p>
```

```html preview
<p class="linkuri"><a href="a.html">Unu</a> <a href="b.html">Doi</a></p>
```

Paragraful ia în continuare toată lățimea. Linkurile sunt inline, așa că se mută la mijlocul lui.

## `margin: 0 auto` centrează cutia

`margin: 0 auto` se pune pe o cutie cu o lățime. Mută **cutia însăși** la mijlocul spațiului ei. Ce e înăuntru rămâne cum era: textul dintr-o cutie centrată începe tot din stânga cutiei.

## Pe care?

- Cuvinte sau linkuri la mijloc: `text-align: center` pe cutia **din jurul** lor.
- O cutie cu lățime la mijloc: `margin: 0 auto` pe cutia **însăși**.

## Strică-l intenționat

Încearcă să centrezi linkurile unui meniu cu `margin: 0 auto` pe linkuri:

```css preview
<style>
  .linkuri {
    background-color: lightyellow;
  }

  /* show */
  .linkuri a {
    margin: 0 auto;
  }
  /* /show */
</style>
<p class="linkuri"><a href="a.html">Unu</a> <a href="b.html">Doi</a></p>
```

Nimic nu se mișcă. Un link e inline: nu are o lățime a lui de centrat, iar elementele inline nu folosesc margin-uri `auto`. Pune în schimb `text-align: center` pe cutia din jurul lor.

---

## Misiune: Meniul la mijloc

**Ce vei vedea**: pe fiecare pagină, Home și Crew sunt împreună la mijlocul rândului meniului.

Pe fiecare pagină, linkurile meniului sunt în stânga.

- Pe fiecare pagină, linkurile meniului sunt centrate pe lățimea paginii, ca grup.
