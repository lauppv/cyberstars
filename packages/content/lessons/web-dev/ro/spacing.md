Uită-te la un raft dintr-un supermarket. Cerealele stau apropiate, apoi e un gol, apoi biscuiții. Nimeni nu are nevoie de un semn care să spună „astea merg împreună”: o spune spațiul. Un formular merge la fel. O etichetă stă aproape de căsuța ei, cu mai mult spațiu înainte de următoarea întrebare.

## Spațiu deasupra, nu dedesubt

Etichetele și căsuțele fără spațiu între ele arată toate ca o singură listă lungă:

```css preview
<style>
  /* show */
  label {
    display: block;
  }
  /* /show */
</style>
<label for="prenume">Prenume</label>
<input id="prenume" />
<label for="nume">Nume</label>
<input id="nume" />
<label for="oras">Oras</label>
<input id="oras" />
```

Acum dă-i fiecărei etichete puțin spațiu deasupra și foarte puțin dedesubt:

```css preview
<style>
  /* show */
  label {
    display: block;
    margin-top: 16px;
    margin-bottom: 4px;
  }
  /* /show */
</style>
<label for="prenume">Prenume</label>
<input id="prenume" />
<label for="nume">Nume</label>
<input id="nume" />
<label for="oras">Oras</label>
<input id="oras" />
```

Fiecare etichetă se depărtează de căsuța de deasupra și rămâne aproape de căsuța ei. Ochiul tău citește acum perechi: „Prenume” și căsuța lui, „Nume” și căsuța lui.

## Grupurile au nevoie de mai mult spațiu

Un grup (`fieldset`) ține mai multe variante, așa că are nevoie de spațiu în jur, mai mult decât o singură etichetă:

```css preview
<style>
  /* show */
  fieldset {
    margin-top: 24px;
    margin-bottom: 24px;
  }
  /* /show */
</style>
<fieldset>
  <legend>Alege o marime</legend>
  <input type="radio" id="mica" name="marime" value="S" />
  <label for="mica">Mica</label>
  <input type="radio" id="mare" name="marime" value="L" />
  <label for="mare">Mare</label>
</fieldset>
<fieldset>
  <legend>Alege o culoare</legend>
  <input type="radio" id="rosu" name="culoare" value="rosu" />
  <label for="rosu">Rosu</label>
  <input type="radio" id="albastru" name="culoare" value="albastru" />
  <label for="albastru">Albastru</label>
</fieldset>
```

Scoate regula: cele două chenare se ating și arată ca un singur bloc. Cu ea, fiecare grup stă de sine stătător. În interiorul unui grup, variantele rămân apropiate.

## Strică-l intenționat

Pune spațiul sub etichetă, nu deasupra:

```css preview
<style>
  /* show */
  label {
    display: block;
    margin-bottom: 16px;
  }
  /* /show */
</style>
<label for="prenume">Prenume</label>
<input id="prenume" />
<label for="nume">Nume</label>
<input id="nume" />
<label for="oras">Oras</label>
<input id="oras" />
```

Acum fiecare etichetă e departe de căsuța ei și chiar sub căsuța dinainte. „Nume” pare să țină de prima căsuță. Spațiul pus în locul greșit e mai rău decât niciun spațiu.

---

## Misiune: Loc între grupuri

**Ce vei vedea**: fiecare etichetă e aproape de căsuța ei, cu un gol clar înainte de următoarea întrebare. Grupurile pentru locuri, extra și persoana de contact au spațiu deasupra și dedesubt, iar butoanele au spațiu deasupra.

În formularul tău nu e spațiu între o căsuță și eticheta următoare, iar grupurile de variante se ating.

- O etichetă stă aproape de căsuța ei: cel mult 8 pixeli între ele.
- Între o căsuță și eticheta următoare sunt cel puțin 16 pixeli, și în grupuri.
- Deasupra și dedesubtul fiecărui grup sunt cel puțin 16 pixeli.
- Deasupra butonului de trimis sunt cel puțin 16 pixeli.
