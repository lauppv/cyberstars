Agață trei tablouri de mărimi diferite pe un rând, pe un perete. Le poți alinia după partea de sus, după partea de jos sau după mijloc. Fiecare fel arată ordonat. Un amestec arată dezordonat.

## `align-items`

`justify-content` așază elementele de-a lungul liniei. `align-items` le așază de-a curmezișul ei: pe un rând, asta înseamnă sus și jos. O tabelă de scor pune numele celor două școli la mijlocul înălțimii scorului mare:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .cutie {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  .scor {
    font-size: 2.5rem;
  }

  /* show */
  .scoruri {
    display: flex;
    align-items: center;
  }
  /* /show */
</style>
<div class="scoruri">
  <p class="cutie">Scoala Nord</p>
  <p class="cutie scor">3 : 1</p>
  <p class="cutie">Scoala Sud</p>
</div>
```

Cele două nume stau la mijlocul scorului, pe aceeași linie cu el. Încearcă celelalte valori în loc de `center`:

- `stretch`: fiecare element e înalt cât rândul. Asta primești când nu-l scrii.
- `flex-start`: sus.
- `flex-end`: jos.

Cu `stretch`, uită-te la cutiile numelor: coboară până unde coboară cutia scorului.

## De ce cutiile de pe un rând au aceeași înălțime

Fără `align-items`, primești `stretch`. Așa că, pe un rând, cutiile sunt înalte cât cea mai înaltă dintre ele, chiar și când au text scurt:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .notita {
    background-color: #1e3a5f;
    padding: 0 12px;
    margin: 4px;
    width: 150px;
  }

  /* show */
  .notite {
    display: flex;
  }
  /* /show */
</style>
<div class="notite">
  <p class="notita">Adu-ti adidasii pentru sport.</p>
  <p class="notita">Excursia la muzeu pleaca vineri la 8:00, de la poarta scolii. Adu un pachet cu mancare si o geaca.</p>
</div>
```

Cutia notiței scurte e înaltă cât cea lungă. Pentru cardurile de pe un rând, de multe ori asta vrei. Adaugă `align-items: flex-start;` și fiecare cutie e înaltă doar cât propriul ei text.

## Strică-l intenționat

Folosește `justify-content` când vrei mijlocul înălțimii:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .cutie {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  .scor {
    font-size: 2.5rem;
  }

  /* show */
  .scoruri {
    display: flex;
    justify-content: center;
  }
  /* /show */
</style>
<div class="scoruri">
  <p class="cutie">Scoala Nord</p>
  <p class="cutie scor">3 : 1</p>
  <p class="cutie">Scoala Sud</p>
</div>
```

Cele trei cutii se mută la mijlocul lățimii, iar numele rămân sus. Pe un rând, `justify-content` înseamnă stânga și dreapta, iar `align-items` înseamnă sus și jos.

---

## Misiune: O singură linie de mijloc

**Ce vei vedea**: numele și linkurile se citesc ca un singur rând de text, cu același spațiu deasupra și dedesubtul linkurilor.

În headerul tău, numele stației și meniul stau unul lângă altul. Dar meniul stă mai sus decât numele: linkurile lui ating partea de sus a headerului.

- Pe fiecare pagină, linkurile meniului stau la mijlocul înălțimii headerului.
- Sunt pe aceeași linie cu numele stației.
