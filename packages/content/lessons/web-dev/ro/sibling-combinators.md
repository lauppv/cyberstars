La o nuntă, discursul care vine **imediat după** cel al miresei e adesea al cavalerului de onoare. Nu orice discurs: cel care urmează. CSS-ul poate alege un element după ce vine chiar înaintea lui, pe același nivel: **fratele** lui.

Frații sunt elemente cu același părinte, unul lângă altul în HTML, cum sunt titlurile și paragrafele din `<body>`-ul unei pagini.

## `+`: fratele de imediat după

```css preview
<style>
  /* show */
  h1 + p {
    font-size: 1.25rem;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<p>Bine ai venit in club! Jucam in fiecare saptamana.</p>
<p>Membrii noi sunt mereu bineveniti.</p>
<h2>Jocurile noastre</h2>
<p>Sah si carti.</p>
<p>Puzzle-uri in zilele ploioase.</p>
```

Asta înseamnă „un `p` care vine **imediat după** un `h1`”: primul paragraf de sub titlul paginii, adesea introducerea. Celelalte paragrafe nu se schimbă și nici un paragraf de după un `h2`.

## `~`: orice frate de după el

```css preview
<style>
  /* show */
  h2 ~ p {
    color: gray;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<p>Bine ai venit in club! Jucam in fiecare saptamana.</p>
<p>Membrii noi sunt mereu bineveniti.</p>
<h2>Jocurile noastre</h2>
<p>Sah si carti.</p>
<p>Puzzle-uri in zilele ploioase.</p>
```

Asta înseamnă „fiecare `p` care vine **după** un `h2`, pe același nivel”, nu doar primul. Paragrafele dinaintea primului `h2` rămân cum erau.

## Strică-l intenționat

Pune ceva între ele:

```html preview
<style>
  h1 + p {
    font-size: 1.25rem;
  }
</style>
<!-- show -->
<h1>Clubul de jocuri</h1>
<img src="img/station.svg" alt="Statia spatiala" />
<p>Bine ai venit in club!</p>
<!-- /show -->
```

`h1 + p` nu se mai potrivește. `p`-ul vine imediat după `img`, nu după `h1`. `+` înseamnă **imediat** după, fără nimic între ele. `h1 ~ p` l-ar găsi în continuare.

---

## Misiune: Introducerea

**Ce vei vedea**: sub Flight Schedule, paragraful „Every departure from the station today.” e cu italic, la fel și primul paragraf al listei echipajului. Celelalte paragrafe nu sunt.

Pe fiecare pagină a site-ului tău, primul paragraf de sub cel mai mare titlu prezintă pagina. Fă-l să arate ca o introducere.

- Paragraful de imediat după cel mai mare titlu e cu italic.
- Celelalte paragrafe ale listei echipajului nu sunt cu italic.
