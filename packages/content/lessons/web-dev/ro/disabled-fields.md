Pe lista unui magazin online, un produs epuizat rămâne adesea pe listă, gri, cu „stoc epuizat” lângă el. Vezi că există, dar nu-l poți pune în coș. Un formular poate face la fel cu o căsuță.

## `disabled`

```html preview
<form>
  <input type="checkbox" id="gustare" name="extra" value="gustare" />
  <label for="gustare">O gustare</label>
  <input type="checkbox" id="bautura" name="extra" value="bautura" disabled />
  <label for="bautura">O bautura (stoc epuizat)</label>
  <button>Comanda</button>
</form>
```

Încearcă să bifezi băutura, pe căsuță sau pe eticheta ei: nu se întâmplă nimic. Apasă Tab: focusul sare peste ea. Ca `required`, scrii `disabled` singur, fără `=` după el: cuvântul e de ajuns.

O căsuță dezactivată nu se trimite niciodată cu formularul, nici măcar când e bifată. Bifează gustarea și dă click pe **Comanda**:

```text
Formularul a fost trimis: extra=gustare
```

## `:disabled`

Browserul face căsuța puțin mai palidă, dar eticheta ei arată ca celelalte. `:disabled` alege un element dezactivat, iar `+` ajunge la eticheta lui:

```css preview
<style>
  /* show */
  input:disabled + label {
    color: gray;
  }
  /* /show */
</style>
<input type="checkbox" id="gustare" name="extra" value="gustare" />
<label for="gustare">O gustare</label>
<input type="checkbox" id="bautura" name="extra" value="bautura" disabled />
<label for="bautura">O bautura (stoc epuizat)</label>
```

Acum o arată și cuvintele.

## Spune de ce

O căsuță gri singură e greu de înțeles. E stricată? E pentru altcineva? Spune mereu de ce în eticheta ei: „stoc epuizat”, „doar pentru membri”, „închis azi”.

## Strică-l intenționat

Fă eticheta gri, dar lasă deoparte `disabled`:

```css preview
<style>
  /* show */
  #bautura + label {
    color: gray;
  }
  /* /show */
</style>
<input type="checkbox" id="gustare" name="extra" value="gustare" />
<label for="gustare">O gustare</label>
<input type="checkbox" id="bautura" name="extra" value="bautura" />
<label for="bautura">O bautura (stoc epuizat)</label>
```

Arată ca și cum n-ai putea s-o alegi. Dar dă click pe ea: căsuța se bifează, iar un formular ar trimite-o. Aspectul trebuie să urmeze ce face de fapt căsuța. Așa că pornește de la `disabled` și lasă `:disabled` să dea aspectul.

---

## Misiune: Stoc epuizat

**Ce vei vedea**: după Wi-Fi, un al patrulea extra: „A space walk (sold out this week)”. Eticheta lui arată mai palidă decât celelalte, iar un click pe ea nu bifează nimic.

Stația le oferă pasagerilor plimbări în spațiu, dar săptămâna asta fiecare loc e ocupat.

- Extra au încă o căsuță de bifat, cu id-ul `extra-spacewalk`, name-ul `extras` și valoarea `spacewalk`.
- Eticheta ei spune de ce nu poate fi aleasă.
- Nimeni nu o poate bifa.
- Eticheta ei arată altfel decât etichetele extra care pot fi alese.
- Și eticheta oricărui alt extra dezactivat mai târziu ar arăta altfel.
