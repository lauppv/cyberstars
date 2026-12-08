Un volan se rotește, dar rămâne la locul lui. Un balon se face mai mare când sufli în el și e tot acolo unde era. Pe lângă mutarea unei cutii, `transform` o poate roti și o poate face mai mare sau mai mică.

## `rotate()`

`rotate()` rotește o cutie în jurul mijlocului ei, cu un unghi în grade, `deg`. O tură întreagă are 360 de grade, așa că un sfert de tură are 90:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .cartonas {
    background-color: #1e3a5f;
    display: inline-block;
    padding: 16px;
    margin: 24px;
  }

  /* show */
  .inclinat {
    transform: rotate(15deg);
  }
  /* /show */
</style>
<p class="cartonas">Drept</p>
<p class="cartonas inclinat">Inclinat</p>
```

Al doilea cartonaș e înclinat spre dreapta, ca o poză pusă în grabă pe perete. Un unghi cu minus, `rotate(-15deg)`, îl rotește în cealaltă parte.

## `scale()`

`scale()` face o cutie mai mare sau mai mică. `1` e mărimea ei, `1.5` e de o dată și jumătate, iar `0.5` e jumătate:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .cartonas {
    background-color: #1e3a5f;
    display: inline-block;
    padding: 16px;
    margin: 24px;
  }

  /* show */
  .mare {
    transform: scale(1.5);
  }
  /* /show */
</style>
<p class="cartonas">Normal</p>
<p class="cartonas mare">Mare</p>
```

Tot ce e în cutie crește: textul, spațiul dinăuntru, fundalul. Crește în jurul mijlocului ei. Ca la `translate`, cutiile din jur nu se mută ca să-i facă loc.

## Rotire la hover

Ca `translate`, o rotire poate veni încet cu o tranziție:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  button {
    font-size: 1.5rem;
    padding: 8px 16px;
  }

  /* show */
  .rotita {
    display: inline-block;
    transition: transform 0.4s;
  }

  button:hover .rotita {
    transform: rotate(180deg);
  }
  /* /show */
</style>
<button type="button"><span class="rotita">⚙</span> Setari</button>
```

Arată cu mouse-ul spre buton: rotița se învârte o jumătate de tură. Uită-te la `display: inline-block` de pe rotiță.

## Strică-l intenționat

Scoate `display: inline-block` de pe `.rotita`. Arată din nou cu mouse-ul spre buton: nu se învârte nimic. Un `<span>` e inline, o bucată dintr-un rând de text, iar o transformare nu merge pe așa ceva. Ca `inline-block`, e o cutie mică a lui, care se poate roti. Browserul nu arată nicio eroare: transformarea e pur și simplu ignorată.

---

## Misiune: Butoane de temă pline de viață

**Ce vei vedea**: arată cu mouse-ul spre butonul Light: soarele lui se rotește. Arată spre Dark: luna lui se rotește. Butonul apăsat, System, e puțin mai mare decât celelalte.

Butoanele de temă de pe pagina de setări ar putea arăta și mai clar care e ales și ar putea părea vii sub mouse.

- Cu mouse-ul peste un buton de temă, iconița lui se rotește, cu un unghi ales de tine.
- Iconița se rotește înapoi când pleacă mouse-ul.
- Butonul însuși nu se rotește.
- Butonul de temă apăsat e cu 10% mai mare decât mărimea lui, oricare buton ar fi apăsat în HTML.
- Butoanele care nu sunt apăsate își păstrează mărimea.

O iconiță dintr-un `<span>` trebuie să fie o cutie înainte să se poată roti.
