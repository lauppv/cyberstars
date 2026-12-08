Într-un magazin online, alegi o mărime dintr-o listă, iar prețul de sub ea se schimbă imediat. Bifezi „ambalaj de cadou”, iar un rând spune „Ambalaj de cadou: da”. N-ai scris nimic. Ai făcut o alegere, iar pagina a răspuns.

## Evenimentul `change`

Evenimentul `change` se întâmplă când vizitatorul face o alegere: o opțiune nouă într-o listă, o căsuță bifată sau debifată, un buton rotund ales. (Într-o căsuță în care scrii, așteaptă până o părăsește vizitatorul, cum ai văzut în lecția trecută.)

```html preview
<label for="marime">Marimea pizzei</label>
<select id="marime">
  <option value="">Alege o marime</option>
  <option value="S">Mica</option>
  <option value="M">Medie</option>
  <option value="L">Mare</option>
</select>
<p>Marime aleasa: <span id="marime-aleasa"></span></p>
<script>
  const marime = document.querySelector("#marime");
  const marimeAleasa = document.querySelector("#marime-aleasa");

  marime.addEventListener("change", () => {
    marimeAleasa.textContent = marime.value;
  });
</script>
```

Alege **Medie**, iar pagina spune `Marime aleasa: M`. `value`-ul unei liste e `value`-ul opțiunii alese, nu cuvintele pe care le arată.

## `.checked`: bifată sau nu

Și o căsuță de bifat are un `value`, dar el nu se schimbă niciodată: e ce trimite formularul când căsuța e bifată. Ca să știi dacă e bifată acum, citește `.checked`. E `true` cât timp e bifată și `false` cât timp nu e:

```html preview
<input type="checkbox" id="cascaval" />
<label for="cascaval">Cascaval in plus</label>
<p>Cascaval in plus: <span id="raspuns-cascaval">nu</span></p>
<script>
  const cascaval = document.querySelector("#cascaval");
  const raspunsCascaval = document.querySelector("#raspuns-cascaval");

  cascaval.addEventListener("change", () => {
    raspunsCascaval.textContent = cascaval.checked ? "da" : "nu";
  });
</script>
```

Bifează căsuța: pagina spune `Cascaval in plus: da`. Debifeaz-o: `Cascaval in plus: nu`.

Ai grijă: `getAttribute("checked")` citește HTML-ul, care rămâne cum l-ai scris. Bifarea unei căsuțe schimbă `.checked`, nu HTML-ul.

## Strică-l intenționat

Ascultă `"click"` pe listă:

```js
marime.addEventListener("click", () => {
  marimeAleasa.textContent = marime.value;
});
```

Cu mouse-ul, poate părea că merge. Acum apasă Tab până ajunge focusul pe listă și alege altă mărime cu săgețile. Pagina nu se schimbă, pentru că n-a dat nimeni click. Vizitatorul a făcut o alegere, așa că ascultă alegerea: `change`.

---

## Misiune: Zbor și masă

**Ce vei vedea**: alege zborul spre Mars Relay, iar tichetul spune `Flight: SL-102`. Când se deschide pagina, spune `Hot meal: no`. Bifează masa caldă și spune `Hot meal: yes`. Debifeaz-o și spune din nou `Hot meal: no`.

Tichetul tău are numele și locul pasagerului. Un pasager vrea să verifice și zborul și masa din el.

- Pe tichet, un element cu id-ul `pass-flight` arată codul zborului ales, ca `SL-102`, imediat ce e ales.
- Un element cu id-ul `pass-meal` spune `yes` cât timp masa caldă e bifată și `no` cât timp nu e.
- E corect și de la început.
- Numele, locul și numărătorul merg în continuare.

`.checked` e deja `true` sau `false`, așa că nu are nevoie de ghilimele.
