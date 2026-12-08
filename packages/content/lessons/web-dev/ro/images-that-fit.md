Deschide un site pe telefon și mișcă-l din greșeală într-o parte. Dacă pagina alunecă stânga-dreapta, ceva de pe ea e mai lat decât ecranul. De obicei e o poză. O poză de 600 de pixeli lățime nu încape pe un telefon de 360 de pixeli lățime.

## `max-width: 100%`

`max-width` e cea mai mare lățime pe care o poate avea ceva. Cu `100%`, cea mai mare lățime e „cât de lat e spațiul în care stă”:

```css preview
<style>
  /* show */
  img {
    max-width: 100%;
  }
  /* /show */
</style>
<h2>Statia noastra</h2>
<img src="img/station.svg" alt="Statia spatiala" width="640" height="400" />
<p>Si pisica noastra, care a venit in vizita:</p>
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" width="150" height="100" />
```

- pe un ecran lat, poza apare la mărimea ei, pentru că încape deja;
- pe un telefon îngust, se micșorează până la lățimea ecranului, niciodată mai lată.

`%` e o unitate nouă: o parte din spațiul din jur. `100%` e tot, iar `50%` e jumătate.

## Păstrează forma: `height: auto`

Dar e o problemă. Pozele tale au un `height` în HTML. Când poza se îngustează, înălțimea rămâne aceeași, așa că poza se turtește. O repari cu:

```css preview
<style>
  /* show */
  img {
    max-width: 100%;
    height: auto;
  }
  /* /show */
</style>
<h2>Statia noastra</h2>
<img src="img/station.svg" alt="Statia spatiala" width="640" height="400" />
<p>Si pisica noastra, care a venit in vizita:</p>
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" width="150" height="100" />
```

`height: auto` înseamnă „calculează înălțimea din lățime”. Așa poza se micșorează păstrându-și forma. `width` și `height` din HTML își fac în continuare prima treabă: îi spun browserului forma pozei înainte să se încarce, ca textul să nu sară.

## Cum încerci

Previzualizarea ta e cât panoul ei de lată. Fă panoul îngust și uită-te cum se micșorează pozele. Multe browsere pot arăta o pagină și la lățimea unui telefon. Vei învăța cum mai târziu în curs.

## Strică-l intenționat

Folosește `width: 100%` în loc de `max-width`:

```css preview
<style>
  /* show */
  img {
    width: 100%;
  }
  /* /show */
</style>
<h2>Statia noastra</h2>
<img src="img/station.svg" alt="Statia spatiala" width="640" height="400" />
<p>Si pisica noastra, care a venit in vizita:</p>
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" width="150" height="100" />
```

Acum **orice** poză crește la toată lățimea, chiar și una mică, care devine uriașă și neclară. `max-width` micșorează doar ce e prea mare și lasă restul cum e.

---

## Misiune: Poze pe telefon

**Ce vei vedea**: pe un ecran de 320 de pixeli lățime, ambele poze încap cu forma lor, iar nimic nu alunecă într-o parte.

Pe telefon, linia ta decorativă e mai lată decât ecranul, iar pagina alunecă într-o parte.

- Pe un ecran de 320 de pixeli lățime, pagina nu are nimic de derulat într-o parte.
- Pozele se micșorează ca să încapă.
- Pozele își păstrează forma.
