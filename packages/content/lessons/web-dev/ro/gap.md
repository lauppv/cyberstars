La cinema e un mic spațiu între scaunele de pe un rând, dar primul scaun e lipit de perete. Un container flex poate lăsa un spațiu de felul ăsta între elementele lui.

## `gap`

`gap` pune spațiu între elementele unui container flex. Doar între ele: niciodată înaintea primului și niciodată după ultimul.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .insigna {
    background-color: #1e3a5f;
    padding: 8px 12px;
    margin: 0;
  }

  /* show */
  .insigne {
    display: flex;
    gap: 16px;
  }
  /* /show */
</style>
<div class="insigne">
  <p class="insigna">Inotator</p>
  <p class="insigna">Cititor</p>
  <p class="insigna">Bucatar</p>
</div>
```

Cele trei insigne au 16 pixeli între ele, iar prima începe tot de la marginea din stânga. O singură regulă pe container, iar fiecare spațiu dintre elemente e la fel.

## De ce nu un margin?

Un margin se pune în jurul fiecărui element, așa că adaugă spațiu și la capetele rândului:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .insigna {
    background-color: #1e3a5f;
    padding: 8px 12px;
    margin: 0;
  }

  /* show */
  .insigne {
    display: flex;
  }

  .insigna {
    margin: 0 8px;
  }
  /* /show */
</style>
<div class="insigne">
  <p class="insigna">Inotator</p>
  <p class="insigna">Cititor</p>
  <p class="insigna">Bucatar</p>
</div>
```

Și aici insignele au 16 pixeli între ele: câte 8 din fiecare parte. Dar acum prima insignă nu mai începe de la marginea din stânga, iar ultima lasă 8 pixeli la sfârșit. Cu `gap`, marginile rămân cum erau.

## Strică-l intenționat

Dă-le `gap` insignelor, nu containerului lor:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .insigna {
    background-color: #1e3a5f;
    padding: 8px 12px;
    margin: 0;
  }

  /* show */
  .insigne {
    display: flex;
  }

  .insigna {
    gap: 16px;
  }
  /* /show */
</style>
<div class="insigne">
  <p class="insigna">Inotator</p>
  <p class="insigna">Cititor</p>
  <p class="insigna">Bucatar</p>
</div>
```

Insignele se ating din nou. `gap` e spațiul dintre elementele unui container, așa că se pune pe container. O insignă nu e un container flex, așa că `gap`-ul ei nu face nimic.

---

## Misiune: Loc între ele

**Ce vei vedea**: cardurile au un spațiu clar între ele, așa că fiecare se citește ca un card separat. În header e spațiu între numele stației și primul link din meniu.

Cardurile tale din wiki stau la mijlocul listei, dar se ating între ele. Iar în header, numele stației e lipit de meniu.

- Pe `wiki.html` sunt cel puțin 16 pixeli între carduri.
- Pe fiecare pagină sunt cel puțin 24 de pixeli între numele stației și meniu.
