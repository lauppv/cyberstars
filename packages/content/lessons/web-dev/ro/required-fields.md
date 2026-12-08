O comandă de pizza fără adresă nu poate fi livrată, oricât de bună ar fi pizza. Unele răspunsuri dintr-un formular nu sunt opționale: fără ele, formularul nu folosește la nimic. Browserul poate refuza să trimită formularul până nu sunt acolo.

## `required`

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" required />
  <button>Intra</button>
</form>
```

Dă click pe **Intra** cu căsuța goală. Nu se trimite nimic. Browserul pune cursorul în căsuță și arată un mic mesaj, ceva de genul „Completează acest câmp”. Scrie o poreclă și dă click din nou:

```text
Formularul a fost trimis: porecla=Racheta
```

Ca `checked`, scrii `required` singur, fără `=` după el: cuvântul e de ajuns.

Mesajul e al browserului. Nu-l scrii tu. Cuvintele și aspectul lui se schimbă de la un browser la altul, în limba vizitatorului.

## Pe o listă

`required` merge și pe o listă, când prima ei variantă are o valoare goală. O valoare goală contează ca „nimic ales”:

```html preview
<form>
  <label for="oras">Oras</label><br />
  <select id="oras" name="oras" required>
    <option value="">Alege un oras</option>
    <option value="cluj">Cluj-Napoca, judetul Cluj</option>
    <option value="iasi">Iasi, judetul Iasi</option>
  </select>
  <button>Vezi vremea</button>
</form>
```

Dă click pe buton fără să alegi un oraș: browserul îți cere să alegi întâi unul. Încă un motiv pentru prima variantă goală.

## Strică-l intenționat

Pune `required` pe etichetă, nu pe căsuță:

```html preview
<form>
  <label for="porecla" required>Porecla</label><br />
  <input id="porecla" name="porecla" />
  <button>Intra</button>
</form>
```

Dă click pe **Intra** cu căsuța goală:

```text
Formularul a fost trimis: porecla=
```

Se trimite. O etichetă e doar niște cuvinte. Nimeni nu scrie în ea, așa că browserul n-o verifică niciodată. `required` merge doar pe ce completează vizitatorul.

---

## Misiune: Întâi patru răspunsuri

**Ce vei vedea**: dă click pe „Book my seat” cu formularul gol. Nu se trimite nimic, iar browserul arată spre căsuța pentru nume. Completează numele, emailul, zborul și data și formularul se trimite.

Acum, un pasager poate trimite un formular gol. Atunci stația primește o rezervare pentru nimeni, pe niciun zbor, în nicio zi.

- Formularul nu se trimite fără nume.
- Nu se trimite fără email.
- Nu se trimite fără zbor.
- Nu se trimite fără dată.
- Restul rămâne opțional: doar cu cele patru completate, formularul se trimite.

Lista ta de zboruri începe pe varianta ei goală, așa că `required` merge și pe ea.
