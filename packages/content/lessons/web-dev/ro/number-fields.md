La cinema cumperi bilete: unul, două, poate patru. Niciodată două și jumătate și niciodată minus unu. O căsuță care întreabă „câte?” ar trebui să știe și ea asta.

## `type="number"`

O căsuță pentru un număr e `type="number"`:

```html preview
<label for="bilete">Bilete</label><br />
<input type="number" id="bilete" />
```

În căsuță apar două săgeți mici. Dă click pe ele sau apasă săgețile sus și jos de pe tastatură, iar numărul crește sau scade cu unu. Încearcă să scrii o literă: cele mai multe browsere nu te lasă. Pe un telefon, tastatura arată cifre.

## `min` și `max`

`min` e cel mai mic număr pe care îl primește căsuța, iar `max` e cel mai mare:

```html preview
<form>
  <label for="bilete">Bilete</label><br />
  <input type="number" id="bilete" name="bilete" min="1" max="4" />
  <button>Cumpara</button>
</form>
```

Dă click pe săgeți: se opresc la 1 și la 4. Acum scrie `9` și dă click pe **Cumpara**. Nu se trimite nimic. Browserul arată un mic mesaj care spune că numărul trebuie să fie cel mult 4. Scrie `3` și se trimite:

```text
Formularul a fost trimis: bilete=3
```

## `step`

O căsuță pentru număr primește numere întregi: 1, 2, 3. Atributul `step` schimbă cât de mare e fiecare salt. Un alergător care notează cât a alergat vrea și jumătăți:

```html preview
<form>
  <label for="alergare">Cat ai alergat? (km)</label><br />
  <input type="number" id="alergare" name="alergare" min="0" step="0.5" />
  <button>Salveaza</button>
</form>
```

Dă click de câteva ori pe săgeata în sus: 0, 0.5, 1, 1.5. Scrie `1.2` și salvează: nu se trimite, iar browserul îți dă cele mai apropiate două numere pe care le primește, 1 și 1.5.

Fără `step`, e ca `step="1"`: doar numere întregi.

## Strică-l intenționat

Scoate `max`-ul de la bilete:

```html preview
<form>
  <label for="bilete">Bilete</label><br />
  <input type="number" id="bilete" name="bilete" min="1" />
  <button>Cumpara</button>
</form>
```

Scrie `400` și dă click pe **Cumpara**:

```text
Formularul a fost trimis: bilete=400
```

Browserul n-a avut nicio limită de verificat, așa că formularul a trimis 400 de bilete. Fiecare limită pe care o lași deoparte e un număr pe care nu-l verifică nimeni.

---

## Misiune: Câte bagaje?

**Ce vei vedea**: o căsuță de genul „Number of bags”, cu săgeți mici. Scrie `2` și trimite: rândul din consolă se termină cu `bags=2`. Scrie `4` și trimite: nu se trimite nimic.

Formularul tău de rezervare cere numele, emailul și telefonul. Fiecare pasager poate lua cel mult trei bagaje sau niciunul.

- Adaugă o căsuță pentru număr cu id-ul `bags`, trimisă ca `bags`.
- Are o etichetă care pune cursorul în ea.
- Primește doar bagaje întregi, de la 0 la 3.
- Browserul nu trimite 4, -1 sau 1.5.
