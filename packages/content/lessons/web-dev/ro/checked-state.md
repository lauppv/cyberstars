Pe un site de pizza, bifezi „cașcaval în plus” și tot rândul se luminează. Vezi imediat ce ai ales. O bifă mică într-o căsuță mică e ușor de ratat. Cuvintele colorate nu.

## `:checked`

`:checked` alege o căsuță de bifat sau un buton rotund, cât timp e bifat:

```css preview
<style>
  /* show */
  input:checked {
    outline: 2px solid orange;
  }
  /* /show */
</style>
<input type="checkbox" id="cascaval" name="extra" value="cascaval" />
<label for="cascaval">Cascaval in plus</label>
<input type="checkbox" id="masline" name="extra" value="masline" />
<label for="masline">Masline</label>
```

Bifează o căsuță: în jurul ei apare o linie portocalie. Debifeaz-o: linia dispare. Merge, dar căsuța e mică și cea mai mare parte din ea o desenează browserul.

## Eticheta de după ea, cu `+`

Oamenii citesc eticheta. Vine imediat după căsuța ei, așa că `+` ajunge la ea. `input:checked + label` înseamnă „o etichetă de imediat după o căsuță bifată”:

```css preview
<style>
  /* show */
  input:checked + label {
    color: darkorange;
    font-weight: bold;
  }
  /* /show */
</style>
<input type="checkbox" id="cascaval" name="extra" value="cascaval" />
<label for="cascaval">Cascaval in plus</label>
<input type="checkbox" id="masline" name="extra" value="masline" />
<label for="masline">Masline</label>
```

Bifează Măsline: cuvintele ei devin portocalii și îngroșate. Debifeaz-o: revin la normal. Butoanele rotunde merg la fel: se luminează doar eticheta celui ales.

## Strică-l intenționat

Folosește `~` în loc de `+`:

```css preview
<style>
  /* show */
  input:checked ~ label {
    color: darkorange;
    font-weight: bold;
  }
  /* /show */
</style>
<input type="radio" id="mica" name="marime" value="S" />
<label for="mica">Mica</label>
<input type="radio" id="medie" name="marime" value="M" />
<label for="medie">Medie</label>
<input type="radio" id="mare" name="marime" value="L" />
<label for="mare">Mare</label>
```

Alege Mică: se luminează toate trei etichetele. `~` alege fiecare etichetă de după căsuța bifată, nu doar eticheta ei. `+` înseamnă imediat după.

---

## Misiune: Ce am ales?

**Ce vei vedea**: Wi-Fi e bifat de la început, așa că eticheta lui iese deja în evidență, de exemplu cu auriu îngroșat. Alege locul de pe culoar: „On the aisle” iese în evidență, iar „By the window” nu. Debifează Wi-Fi: eticheta lui arată din nou ca celelalte.

Formularul tău arată locul și extra alese de un pasager doar printr-un mic punct sau o bifă.

- Eticheta fiecărei căsuțe bifate iese în evidență față de etichetele variantelor nealese.
- Și eticheta locului ales iese în evidență.
- Când o variantă nu mai e aleasă, eticheta ei arată din nou ca celelalte.
- O etichetă care iese în evidență se citește în continuare ușor: un contrast de cel puțin 4.5:1 cu fundalul.

Fiecare etichetă vine imediat după căsuța ei.
