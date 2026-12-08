Pe multe telefoane poți alege o culoare din setări, iar comutatoarele și bifele din fiecare aplicație o iau. Pe o pagină web, căsuțele de bifat și butoanele rotunde vin în albastrul browserului, oricare ar fi culorile paginii tale. O singură proprietate schimbă asta.

## `accent-color`

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  input[type="checkbox"] {
    accent-color: orange;
  }
  /* /show */
</style>
<input type="checkbox" id="gol" checked />
<label for="gol">Gol marcat</label>
<input type="checkbox" id="cartonas" />
<label for="cartonas">Cartonas galben</label>
```

Căsuța bifată e acum portocalie, nu albastră. Bifează și cealaltă: tot portocalie. Browserul desenează în continuare căsuța și alege singur culoarea bifei, ca ea să se vadă pe portocaliul tău.

Merge la fel pe butoanele rotunde:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  input[type="radio"] {
    accent-color: orange;
  }
  /* /show */
</style>
<input type="radio" id="gazde" name="echipa" value="gazde" checked />
<label for="gazde">Echipa gazda</label>
<input type="radio" id="oaspeti" name="echipa" value="oaspeti" />
<label for="oaspeti">Echipa oaspete</label>
```

## Se moștenește

Ca `color`, `accent-color` trece de la un element la tot ce e în el. Setează-l o dată pe un formular și fiecare căsuță din el îl ia:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  form {
    accent-color: orange;
  }
  /* /show */
</style>
<form>
  <input type="checkbox" id="gol" checked />
  <label for="gol">Gol marcat</label>
  <input type="radio" id="gazde" name="echipa" value="gazde" checked />
  <label for="gazde">Echipa gazda</label>
</form>
```

## Strică-l intenționat

Încearcă în schimb `color`:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  input[type="checkbox"] {
    color: orange;
  }
  /* /show */
</style>
<input type="checkbox" id="gol" checked />
<label for="gol">Gol marcat</label>
```

Tot albastru. `color` e pentru text, iar o căsuță de bifat nu are text. Nici `background-color` nu ajută: browserul desenează singur căsuța, deasupra lui.

---

## Misiune: Culorile stației

**Ce vei vedea**: bifa de la Wi-Fi și punctul locului ales apar într-o culoare a site-ului tău, cum ar fi auriul titlurilor.

Locurile și extra din formularul tău sunt încă bifate în albastrul browserului, care nu ține de nicio parte a site-ului tău.

- Fiecare căsuță de bifat are o culoare aleasă de tine, nu a browserului.
- La fel fiecare buton rotund.
- O căsuță sau un buton rotund adăugat mai târziu în formular primește și el culoarea.
