La aeroport, fiecare bagaj cu un abțibild „fragil” merge pe un cărucior special. Pe muncitori nu-i interesează al cui e bagajul, ci doar că are abțibildul. CSS-ul poate alege elemente la fel: după un **atribut** pe care îl au.

## `[atribut]`

Parantezele pătrate aleg elemente după atributele lor:

```css preview
<style>
  a {
    text-decoration: none;
  }

  /* show */
  a[target] {
    font-style: italic;
  }
  /* /show */
</style>
<p><a href="https://en.wikipedia.org/wiki/Chess" target="_blank">Regulile sahului</a></p>
<p><a href="jocuri.html">Jocurile noastre</a></p>
```

Asta înseamnă „fiecare `a` care **are** un atribut `target`”, oricare ar fi valoarea lui.

## `[atribut="valoare"]`

Cu o valoare, alege doar elementele al căror atribut are exact valoarea aceea:

```css preview
<style>
  a {
    text-decoration: none;
  }

  /* show */
  a[target="_blank"] {
    text-decoration: underline;
  }
  /* /show */
</style>
<p><a href="https://en.wikipedia.org/wiki/Chess" target="_blank">Regulile sahului</a></p>
<p><a href="jocuri.html">Jocurile noastre</a></p>
```

Linkurile care deschid un tab nou sunt subliniate, ca vizitatorii să știe înainte să dea click.

Încă câteva feluri de potrivire:

- `a[href^="https"]`: `href`-ul **începe cu** `https`: linkuri spre alte site-uri;
- `a[href$=".pdf"]`: `href`-ul **se termină cu** `.pdf`;
- `img[alt=""]`: poze cu un `alt` gol, cele care sunt doar decor.

## Strică-l intenționat

Scrie greșit valoarea:

```css preview
<style>
  a {
    text-decoration: none;
  }

  /* show */
  a[target="blank"] {
    text-decoration: underline;
  }
  /* /show */
</style>
<p><a href="https://en.wikipedia.org/wiki/Chess" target="_blank">Regulile sahului</a></p>
<p><a href="jocuri.html">Jocurile noastre</a></p>
```

Nimic nu e subliniat. Linkurile tale spun `_blank`, cu liniuța de jos. Un selector de atribut potrivește valoarea exact, literă cu literă.

---

## Misiune: Linkuri care pleacă

**Ce vei vedea**: linkul spre celălalt site e subliniat. Celelalte linkuri de pe pagină nu au linie.

Pe pagina principală, linkul despre stațiile spațiale deschide un alt site într-un tab nou. Vizitatorii ar trebui să știe înainte să dea click.

- Fiecare link care deschide un tab nou e subliniat.
- Celelalte linkuri nu sunt subliniate.
