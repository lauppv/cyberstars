03/04 e 3 aprilie sau 4 martie? Depinde de țară. Oamenii scriu datele în multe feluri. Când un formular trimite una, serverul nu poate întreba ce ai vrut să spui.

## `type="date"`

O căsuță pentru o dată e `type="date"`:

```html preview
<label for="petrecere">Ziua petrecerii</label><br />
<input type="date" id="petrecere" />
```

Căsuța arată părțile unei date și un mic buton cu un calendar. Dă click pe el: se deschide un calendar și alegi ziua. Poți și să dai click pe o parte și s-o scrii. Pe un telefon, se deschide un calendar sau o roată cu date.

Ordinea părților pe ecran urmează limba calculatorului tău. Cineva din Cluj vede întâi ziua, iar cineva din New York vede întâi luna. Fiecare citește data așa cum e obișnuit.

## Valoarea pe care o trimite

Acum pune căsuța într-un formular, cu un nume:

```html preview
<form>
  <label for="petrecere">Ziua petrecerii</label><br />
  <input type="date" id="petrecere" name="petrecere" />
  <button>Invita</button>
</form>
```

Alege 14 mai 2031 și dă click pe **Invita**:

```text
Formularul a fost trimis: petrecere=2031-05-14
```

Orice ar arăta căsuța, formularul trimite data mereu la fel: anul, luna, apoi ziua, cu liniuțe. Patru cifre, două, două. Cineva din Cluj și cineva din New York trimit exact același text, așa că serverul nu trebuie niciodată să ghicească.

## Strică-l intenționat

Folosește o căsuță de text simplă pentru dată:

```html preview
<form>
  <label for="petrecere">Ziua petrecerii</label><br />
  <input id="petrecere" name="petrecere" />
  <button>Invita</button>
</form>
```

Scrie `03/04` și trimite:

```text
Formularul a fost trimis: petrecere=03/04
```

Martie sau aprilie? Nu-și dă nimeni seama. Iar următorul invitat scrie `vinerea viitoare`. O căsuță pentru dată nu permite asta: fiecare dată pe care o trimite arată la fel.

---

## Misiune: Ce zi?

**Ce vei vedea**: o căsuță de genul „Travel date”, cu un buton cu calendar. Alege 14 mai 2031 și trimite: rândul din consolă conține `date=2031-05-14`.

Formularul tău de rezervare cere numele, emailul, telefonul și bagajele, dar nu și ziua călătoriei.

- Adaugă o căsuță pentru dată cu id-ul `travel-date`, trimisă ca `date`.
- Are o etichetă care pune cursorul în ea.
- Formularul trimite ziua aleasă, ca an-lună-zi.

Un id și un name nu trebuie să fie același cuvânt.
