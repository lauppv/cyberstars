Titlul unui afiș e de obicei la mijloc. O scrisoare începe din stânga. Un preț din vitrina unui magazin e uneori în dreapta. Locul în care stă un rând de text, în stânga, la mijloc sau în dreapta, e **alinierea** lui.

## `text-align`

```css preview
<style>
  /* show */
  h1 {
    text-align: center;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Textul titlului e acum la mijlocul paginii.

Valorile:

- `left`: începutul rândului. Textul face asta când nu spui altceva;
- `center`: mijlocul;
- `right`: capătul rândului;
- `justify`: face fiecare rând să umple toată lățimea, așa că ambele margini sunt drepte, ca într-un ziar.

## Merge pe un bloc

`text-align` așază textul **în** bloc. Un titlu sau un paragraf e cât pagina de lat, așa că textul lui se poate mișca pe toată lățimea aia.

Pe un element inline, cum e un `<strong>` din mijlocul unei propoziții, nu face nimic. `<strong>` e doar cât cuvintele lui de lat, așa că ele n-au loc să se miște. Ca să centrezi niște cuvinte, pune-le în propriul lor paragraf și centrează paragraful.

## Folosește-l cu grijă

Textul centrat e bun pentru lucruri scurte: un titlu, un rând de linkuri, un nume la final. Un paragraf lung la mijloc se citește greu. Fiecare rând începe în alt loc, iar ochii tăi trebuie să-l caute. Ține textul lung în stânga.

## Strică-l intenționat

Centrează un link dintr-o propoziție:

```css preview
<style>
  /* show */
  a {
    text-align: center;
  }
  /* /show */
</style>
<p>Esti nou in joc? <a href="https://en.wikipedia.org/wiki/Chess">Citeste despre sah</a> inainte sa incepi.</p>
```

Nimic nu se mișcă. Linkul e inline, așa că e doar cât cuvintele lui de lat. Pune regula pe paragraful care ține linkul și tot rândul se mută la mijloc.

---

## Misiune: Centrat sus

**Ce vei vedea**: Welcome aboard la mijlocul paginii, iar rândul cu Jump to today și Visiting hours tot la mijloc.

Partea de sus a paginii ar trebui să pară ca plăcuța de la ușa unei stații.

- Cel mai mare titlu e centrat.
- Paragraful cu linkurile de salt are clasa `jumps`.
- Paragraful ăla e centrat.
