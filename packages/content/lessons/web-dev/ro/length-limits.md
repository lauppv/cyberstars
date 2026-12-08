Un joc îți cere o poreclă. O literă? Prea scurt: nu mai știe nimeni care jucător e care. O propoziție întreagă? Nu încape pe lista cu scoruri. O căsuță poate spune cât de scurt și cât de lung poate fi un răspuns.

## `maxlength`: cel mult

`maxlength` e cel mai mare număr de caractere pe care îl primește o căsuță. Un caracter e orice literă, cifră, spațiu sau semn:

```html preview
<label for="porecla">Porecla (pana la 12 caractere)</label><br />
<input id="porecla" maxlength="12" />
```

Scrie o poreclă lungă: după 12 caractere, căsuța nu mai primește nimic. Spune limita în etichetă, altfel vizitatorul crede că i s-a stricat tastatura.

Merge și pe un textarea:

```html preview
<label for="parere">Parerea ta (pana la 100 de caractere)</label><br />
<textarea id="parere" rows="3" maxlength="100"></textarea>
```

## `minlength`: cel puțin

`minlength` e cel mai mic număr de caractere de care are nevoie o căsuță înainte să se trimită formularul:

```html preview
<form>
  <label for="porecla">Porecla (3 pana la 12 caractere)</label><br />
  <input id="porecla" name="porecla" minlength="3" maxlength="12" />
  <button>Intra</button>
</form>
```

Scrie `Al` și dă click pe **Intra**. Nu se trimite nimic, iar browserul spune să folosești cel puțin 3 caractere. Scrie `Ali` și se trimite.

E o surpriză: o căsuță goală se trimite totuși. `minlength` verifică doar ce s-a scris. Pentru o căsuță care nu poate rămâne goală, adaugă și `required`.

## Strică-l intenționat

Schimbă între ele cele două numere:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" minlength="12" maxlength="3" />
  <button>Intra</button>
</form>
```

Scrie o poreclă și trimite. Căsuța se oprește la 3 caractere, dar formularul vrea 12, așa că nicio poreclă nu poate fi trimisă vreodată. Browserul nu te avertizează despre limite fără sens. Citește-ți numerele de două ori.

---

## Misiune: Nici prea scurt, nici prea lung

**Ce vei vedea**: scrie un nume de peste 40 de caractere: căsuța se oprește la al 40-lea. Completează restul formularului cu un nume dintr-o literă și trimite: nu se trimite nimic.

Căsuța ta pentru nume primește o literă sau o carte întreagă, la fel și căsuța pentru note. Biletele stației au loc pentru 40 de caractere de nume, iar echipajul citește doar note scurte.

- Un nume are cel puțin 2 caractere: formularul nu se trimite doar cu unul.
- Un nume are cel mult 40 de caractere: căsuța nu primește mai mult de 40.
- Notele au cel mult 200 de caractere.

Limitele numără caractere, inclusiv spațiile, nu cuvinte.
