Înainte să te muți într-o cameră nouă, poate o desenezi pe hârtie: patul aici, biroul lângă fereastră, dulapul de-a lungul întregului perete. Un desen de felul ăsta se citește ușor, mult mai ușor decât niște numere. CSS te lasă să desenezi în cuvinte așezarea unui grid.

## `grid-template-areas`

`grid-template-areas` e un desen al gridului. Fiecare text între ghilimele e un rând, iar fiecare cuvânt din el e o celulă: numele a ceea ce merge acolo. Un nume scris în două celule alăturate le ia pe amândouă. O parte cu nume a gridului se numește **zonă** (în engleză, **area**):

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .titlu,
  .meniu,
  .poveste {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 1fr 2fr;
    grid-template-areas:
      "sus sus"
      "lateral poveste";
    gap: 12px;
  }

  .titlu {
    grid-area: sus;
  }

  .meniu {
    grid-area: lateral;
  }

  .poveste {
    grid-area: poveste;
  }
  /* /show */
</style>
<div class="pagina">
  <p class="poveste">A fost odata o pisica ce traia pe o barca.</p>
  <p class="meniu">Capitole</p>
  <h1 class="titlu">Pisica de pe barca</h1>
</div>
```

Desenul are două rânduri. Primul e `sus sus`: o zonă peste ambele coloane. Al doilea e `lateral poveste`: două zone, câte una în fiecare coloană.

## `grid-area`: cine unde merge

`grid-area` pune un element în zona cu numele ăla. Tu alegi numele: `sus`, `lateral` și `poveste` nu înseamnă nimic pentru CSS. Trebuie doar să fie la fel în desen și în `grid-area`.

Uită-te la HTML: titlul vine **ultimul**, dar apare sus. Ca liniilor gridului, nici zonelor nu le pasă de ordinea din HTML.

## O celulă goală

Un `.` în desen e o celulă în care nu e nimic:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .titlu,
  .meniu,
  .poveste {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 1fr 2fr;
    grid-template-areas:
      ". sus"
      "lateral poveste";
    gap: 12px;
  }
  /* /show */

  .titlu {
    grid-area: sus;
  }

  .meniu {
    grid-area: lateral;
  }

  .poveste {
    grid-area: poveste;
  }
</style>
<div class="pagina">
  <p class="poveste">A fost odata o pisica ce traia pe o barca.</p>
  <p class="meniu">Capitole</p>
  <h1 class="titlu">Pisica de pe barca</h1>
</div>
```

Acum titlul ia doar coloana din dreapta, deasupra poveștii, iar celula din stânga sus rămâne goală.

## Strică-l intenționat

Desenează o zonă care nu e un dreptunghi:

```css
grid-template-areas:
  "sus lateral"
  "lateral poveste";
```

`lateral` e acum în două celule care se ating doar într-un colț. Browserul nu poate folosi un astfel de desen, așa că ignoră tot `grid-template-areas`. Acum numele nu mai duc nicăieri: elementele ajung în locuri ciudate, iar unele chiar dispar. O zonă trebuie să fie mereu un dreptunghi. Dacă așezarea ți se strică, uită-te întâi la desen.

---

## Misiune: Panourile paginii de bord

**Ce vei vedea**: sub carduri, camera de pe rampă și ultima lansare una lângă alta, iar numărătoarea inversă sub amândouă, pe toată lățimea:

```text
The launch pad, live    The last launch
[pad camera]            [launch video]
The countdown
[countdown]
```

Sub carduri, camera de pe rampă, ultima lansare și numărătoarea inversă vin una sub alta, iar video-urile ocupă mult loc.

- Camera de pe rampă, ultima lansare și numărătoarea inversă sunt fiecare în partea ei, fiecare cu titlul ei.
- Părțile astea, numite **panouri**, au id-urile `pad-panel`, `launch-panel` și `countdown-panel`.
- O cutie cu clasa `panels` le conține pe toate trei.
- Panoul camerei de pe rampă e în stânga, iar cel al ultimei lansări în dreapta, unul lângă altul.
- Panoul numărătorii inverse e sub amândouă, lat cât cele două împreună.
- Rămâne așa chiar și când panourile vin în altă ordine în HTML.
- Pe un calculator și într-o fereastră lată de 800 de pixeli, niciun video nu iese din panoul lui.

Un video e o cutie, ca o poză: `max-width` îl ține în panoul lui.
