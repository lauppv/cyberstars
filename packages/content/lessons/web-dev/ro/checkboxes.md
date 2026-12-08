Când comanzi o pizza, meniul te întreabă: cașcaval în plus? Ciuperci? Măsline? Poți să spui da la niciuna, la una sau la toate trei. Fiecare e un mic da sau nu, iar un formular le întreabă cu niște căsuțe mici pe care le bifezi.

## `type="checkbox"`

O căsuță de bifat e `type="checkbox"`:

```html preview
<input type="checkbox" id="cascaval" />
<label for="cascaval">Cascaval in plus</label>
```

Vezi un mic pătrat. Dă click pe el și apare o bifă. Dă click din nou și bifa a dispărut. Acum dă click pe cuvinte: și ele bifează căsuța, pentru că eticheta e a ei, ca la o căsuță de text. La o căsuță de bifat, eticheta vine de obicei imediat după ea.

## `value`: ce trimite o căsuță bifată

```html preview
<form>
  <input type="checkbox" id="cascaval" name="extra" value="cascaval" />
  <label for="cascaval">Cascaval in plus</label><br />
  <input type="checkbox" id="masline" name="extra" value="masline" />
  <label for="masline">Masline</label><br />
  <button>Comanda</button>
</form>
```

Bifează ambele căsuțe și dă click pe **Comanda**:

```text
Formularul a fost trimis: extra=cascaval&extra=masline
```

O căsuță bifată trimite numele și `value`-ul ei. O căsuță nebifată nu trimite nimic. Debifează măslinele și trimite din nou: se trimite doar `extra=cascaval`.

Căsuțele aceleiași întrebări au același nume, iar fiecare are valoarea ei. Așa știe serverul că răspund la aceeași întrebare.

## `checked`: bifată de la început

```html preview
<input type="checkbox" id="noutati" name="noutati" value="da" checked />
<label for="noutati">Trimite-mi noutatile clubului</label>
```

`checked` face o căsuță să înceapă bifată. Ca `defer`, îl scrii singur, fără `=` după el: cuvântul e de ajuns. Vizitatorul o poate debifa în continuare.

## Strică-l intenționat

Scoate valorile:

```html preview
<form>
  <input type="checkbox" id="cascaval" name="extra" />
  <label for="cascaval">Cascaval in plus</label><br />
  <input type="checkbox" id="masline" name="extra" />
  <label for="masline">Masline</label><br />
  <button>Comanda</button>
</form>
```

Bifează-le pe amândouă și trimite:

```text
Formularul a fost trimis: extra=on&extra=on
```

O căsuță fără valoare trimite `on`. Ce s-a cerut în plus? Nu-și dă nimeni seama.

---

## Misiune: Extra la bord

**Ce vei vedea**: trei căsuțe, fiecare cu cuvintele ei alături, iar Wi-Fi e deja bifat. Bifează masa și trimite: rândul din consolă conține `extras=meal&extras=wifi`.

Formularul tău de rezervare întreabă cine zboară, când și cu câte bagaje. Stația mai oferă câteva lucruri în plus pentru călătorie: o masă caldă, o pătură călduroasă și Wi-Fi la bord.

- Adaugă trei căsuțe de bifat, toate cu numele `extras`.
- Valorile lor sunt `meal`, `blanket` și `wifi`.
- Fiecare căsuță are o etichetă, iar un click pe etichetă o bifează sau o debifează.
- Wi-Fi e gratuit și cei mai mulți pasageri îl vor, așa că căsuța lui începe bifată.
- Celelalte două căsuțe încep goale.
