Într-un autobuz plin, oamenii se strâng ca să facă loc. Dar un scaun nu devine niciodată mai îngust decât un om: sub atât, nimeni nu mai poate sta pe el. Și coloana unui grid poate avea o mărime cea mai mică și una cea mai mare.

## Părțile pot deveni prea mici

Două coloane care împart spațiul, într-o cutie îngustă:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .principal,
  .lateral {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    width: 300px;
  }
  /* /show */
</style>
<div class="pagina">
  <p class="principal">Excursia clasei pleaca luni la munte.</p>
  <p class="lateral">Adu haine groase</p>
</div>
```

Cutia are 300 de pixeli lățime, așa că fiecare coloană primește vreo 146. Nota din dreapta trebuie să treacă pe două rânduri, deși are doar trei cuvinte.

## `minmax()`

`minmax()` îi dă unei coloane două mărimi: cea mai mică pe care o poate avea și cea mai mare:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .principal,
  .lateral {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 1fr minmax(180px, 1fr);
    gap: 8px;
    width: 300px;
  }
  /* /show */
</style>
<div class="pagina">
  <p class="principal">Excursia clasei pleaca luni la munte.</p>
  <p class="lateral">Adu haine groase</p>
</div>
```

Coloana notei nu mai e acum niciodată mai îngustă de 180 de pixeli și niciodată mai lată decât partea ei, `1fr`. În 300 de pixeli, o parte egală ar fi prea mică, așa că nota își ia cei 180, iar coloana din stânga primește ce a rămas.

Acum schimbă `width: 300px` în `width: 600px`. Acum e loc pentru amândouă, iar cele două coloane sunt din nou egale. Partea fiecăreia e mai mare de 180, așa că mărimea cea mai mică nu mai contează.

## Mărimea cea mai mare

Și a doua mărime poate fi în pixeli. `minmax(100px, 200px)` e o coloană între 100 și 200 de pixeli. Își ia partea din spațiu, dar niciodată mai mult de 200, nici pe un ecran foarte lat.

## Strică-l intenționat

Fă mărimea cea mai mică mai mare decât cutia: `minmax(400px, 1fr)` într-o cutie lată de 300 de pixeli. Coloana își ia oricum cei 400 de pixeli, iar rândul iese din cutie. Gridul păstrează mereu mărimea cea mai mică, chiar și când n-are loc pentru ea. Ține-o destul de mică pentru cel mai îngust ecran la care te gândești.

---

## Misiune: Loc pentru lansare

**Ce vei vedea**: într-o fereastră lată de 600 de pixeli, ultima lansare își păstrează 300 de pixeli, iar camera de pe rampă primește ce a rămas. Într-o fereastră lată, cele două sunt la fel de late, ca înainte.

Într-o fereastră îngustă, camera de pe rampă și ultima lansare împart lățimea, iar legenda ultimei lansări trebuie să încapă într-o coloană subțire.

- Panoul ultimei lansări nu e niciodată mai îngust de 300 de pixeli.
- Când nu e loc pentru amândouă, panoul camerei de pe rampă se îngustează.
- Când e loc, cele două panouri au aceeași lățime, pe un calculator și într-o fereastră lată de 800 de pixeli.
- Nimic nu iese în lateral, nici într-o fereastră lată de 600 de pixeli.
