Scrie o propoziție lungă în caiet. Când se termină rândul, continui la începutul rândului următor. Nu scrii ultimele cuvinte tot mai mic ca să încapă. Un container flex face exact asta, dacă nu-i spui să înceapă un rând nou.

## Un singur rând, orice ar fi

Un container flex își ține toate elementele pe un singur rând. Când nu încap, le face mai înguste:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
    width: 110px;
  }

  /* show */
  .album {
    display: flex;
    gap: 8px;
  }
  /* /show */
</style>
<div class="album">
  <p class="poza">Plaja</p>
  <p class="poza">Ziua mea</p>
  <p class="poza">Zi cu zapada</p>
  <p class="poza">Concert</p>
  <p class="poza">Gradina</p>
  <p class="poza">Muzeu</p>
  <p class="poza">Picnic</p>
</div>
```

Fiecare poză ar trebui să aibă 110 pixeli lățime. Dar șapte poze nu încap în spațiu, așa că toate devin mai înguste, iar numele Zi cu zapada trece pe două rânduri. O poză nu poate deveni mai îngustă decât cel mai lung cuvânt al ei, așa că pe un telefon rândul iese în lateral.

## `flex-wrap`

`flex-wrap: wrap` lasă elementele să treacă pe un rând nou când nu mai e loc:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
    width: 110px;
  }

  /* show */
  .album {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  /* /show */
</style>
<div class="album">
  <p class="poza">Plaja</p>
  <p class="poza">Ziua mea</p>
  <p class="poza">Zi cu zapada</p>
  <p class="poza">Concert</p>
  <p class="poza">Gradina</p>
  <p class="poza">Muzeu</p>
  <p class="poza">Picnic</p>
</div>
```

Fiecare poză își păstrează cei 110 pixeli. Cele care nu încap trec pe rândul următor, iar `gap` se pune și între rânduri. Fă panoul previzualizării mai îngust sau mai lat și uită-te cum se mută pozele de pe un rând pe altul.

Fără `flex-wrap`, primești `nowrap`: un singur rând, orice ar fi.

## Strică-l intenționat

Dă-le `flex-wrap` pozelor, nu albumului:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
    width: 110px;
  }

  /* show */
  .album {
    display: flex;
    gap: 8px;
  }

  .poza {
    flex-wrap: wrap;
  }
  /* /show */
</style>
<div class="album">
  <p class="poza">Plaja</p>
  <p class="poza">Ziua mea</p>
  <p class="poza">Zi cu zapada</p>
  <p class="poza">Concert</p>
  <p class="poza">Gradina</p>
  <p class="poza">Muzeu</p>
  <p class="poza">Picnic</p>
</div>
```

Pozele sunt din nou înguste. Trecerea pe rând nou hotărăște unde merg elementele unui container, așa că se pune pe container, ca `display: flex` și `gap`.

---

## Misiune: Un rând nou când nu mai e loc

**Ce vei vedea**: pe un calculator, cele trei carduri stau pe un rând, ca înainte. Când ecranul se îngustează, ultimul card trece pe un rând nou. Pe un telefon, cardurile stau unul sub altul.

Cardurile tale rămân pe un singur rând, oricât de îngust ar fi ecranul. Pe un telefon devin prea înguste, iar pagina iese în lateral. Previzualizarea ta e cât panoul ei de lată, așa că fă panoul îngust și uită-te.

- Când cardurile nu încap pe un rând, cardul următor trece pe un rând nou.
- Sunt cel puțin 16 pixeli între rânduri.
- Pe un telefon, cardurile stau unul sub altul.
- Fiecare card are în continuare între 200 și 300 de pixeli lățime.
- Nimic nu iese în lateral.
