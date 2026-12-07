Un tricou vine în mărimea mică, medie sau mare. Alegi o singură mărime, niciodată două. Pe un formular de hârtie, oamenii bifează uneori două căsuțe din greșeală. Pe o pagină web, există un fel de buton care face asta imposibil.

## `type="radio"`

```html preview
<input type="radio" id="mica" name="marime" value="S" />
<label for="mica">Mica</label><br />
<input type="radio" id="medie" name="marime" value="M" />
<label for="medie">Medie</label><br />
<input type="radio" id="mare" name="marime" value="L" />
<label for="mare">Mare</label>
```

Vezi butoane rotunde, fiecare cu eticheta lui. Dă click pe **Mica**, apoi pe **Mare**: Mica nu mai e aleasă. Doar unul poate fi ales.

Se numesc **butoane radio**, după butoanele radiourilor vechi din mașini. Apăsai butonul pentru un post, iar butonul apăsat înainte sărea înapoi.

## Un nume, o alegere

`name`-ul leagă butoanele între ele. Toate butoanele rotunde cu același nume sunt o singură întrebare și doar unul dintre ele poate fi ales. Fiecare are `value`-ul lui, iar formularul îl trimite pe cel ales:

```html preview
<form>
  <input type="radio" id="mica" name="marime" value="S" />
  <label for="mica">Mica</label><br />
  <input type="radio" id="mare" name="marime" value="L" />
  <label for="mare">Mare</label><br />
  <button>Comanda</button>
</form>
```

Alege **Mare** și dă click pe **Comanda**:

```text
Formularul a fost trimis: marime=L
```

Odată ales unul, un al doilea click pe el nu-l deselectează. Ca să-ți schimbi răspunsul, alegi altul.

## Strică-l intenționat

Dă-i fiecărui buton numele lui:

```html preview
<input type="radio" id="mica" name="mica" value="S" />
<label for="mica">Mica</label><br />
<input type="radio" id="medie" name="medie" value="M" />
<label for="medie">Medie</label><br />
<input type="radio" id="mare" name="mare" value="L" />
<label for="mare">Mare</label>
```

Dă click pe toate trei: toate trei sunt alese și nu poți deselecta niciunul. Trei nume fac trei întrebări, fiecare cu un singur răspuns.

---

## Misiune: La fereastră sau pe culoar?

**Ce vei vedea**: două butoane rotunde, de genul „By the window” și „On the aisle”. Alege culoarul și trimite: rândul din consolă conține `seat=aisle`.

Formularul tău de rezervare întreabă de lucrurile în plus, dar nu și de loc. Un pasager stă la fereastră sau pe culoar, drumul dintre scaune. Niciodată pe amândouă.

- Adaugă două butoane rotunde cu numele `seat`.
- Valorile lor sunt `window` și `aisle`.
- Doar unul poate fi ales odată, iar formularul îl trimite pe cel ales.
- Fiecare are o etichetă, iar un click pe etichetă îi alege butonul.
