Site-ul unui magazin îți cere codul poștal, ca să găsească cel mai apropiat magazin. Scrie `40000`, iar el îți spune imediat că un cod poștal are șase cifre, înainte să mergi mai departe. Un formular poate face asta singur, cu un tipar. Browserul refuză un răspuns care nu se potrivește, la fel cum refuză o căsuță `required` goală.

## `pattern`

Atributul `pattern` pune un regex pe o căsuță. Atunci browserul refuză să trimită formularul cât timp în căsuță e un text care nu se potrivește:

```html preview
<form>
  <label for="cod">Codul postal</label>
  <input id="cod" name="cod" pattern="\d{6}" />
  <button>Gaseste magazinul</button>
</form>
```

Scrie `40000` și dă click pe **Gaseste magazinul**. Nu se trimite nimic. Browserul arată spre căsuță, cu un mesaj de felul „Respectă formatul cerut”. Scrie `400001`:

```text
Formularul a fost trimis: cod=400001
```

Două lucruri sunt diferite față de un regex dintr-un script:

- Fără bare oblice. Tiparul e valoarea atributului, între ghilimelele lui: `pattern="\d{6}"`, nu `pattern="/\d{6}/"`.
- Nu e nevoie de `^` și `$`. Un `pattern` verifică mereu tot textul, ca și cum ar fi acolo. `4000012` e refuzat.

Căsuța primește și `:invalid`, așa că stilurile pe care le-ai scris pentru răspunsurile greșite apar pe ea.

## O căsuță goală trece

Golește căsuța și dă click din nou:

```text
Formularul a fost trimis: cod=
```

`pattern` verifică doar ce e scris. O căsuță goală n-are nimic de verificat, așa că trece. Când răspunsul nu poate lipsi, adaugă `required`:

```html preview
<form>
  <label for="cod">Codul postal</label>
  <input id="cod" name="cod" pattern="\d{6}" required />
  <button>Gaseste magazinul</button>
</form>
```

Acum o căsuță goală e refuzată, la fel și `40000`. Trec doar șase cifre.

## Scriptul și browserul

Scriptul tău poate testa aceeași regulă cu un regex, ca să răspundă pe măsură ce vizitatorul scrie. `pattern` nu înlocuiește asta. El hotărăște dacă formularul poate pleca. Multe formulare le au pe amândouă, cu aceeași regulă în fiecare loc.

## Strică-l intenționat

Scrie barele oblice, ca într-un script:

```html preview
<form>
  <label for="cod">Codul postal</label>
  <input id="cod" name="cod" pattern="/\d{6}/" required />
  <button>Gaseste magazinul</button>
</form>
```

Scrie `400001` și dă click: browserul îl refuză. Barele oblice fac acum parte din tipar, așa că acceptă doar un text ca `/400001/`. În `pattern`, scrie doar ce merge între barele oblice.

---

## Misiune: Refuzat la poartă

**Ce vei vedea**: completează formularul cu numărul de ecuson `OS482` și dă click pe **Book my seat**. Browserul arată spre căsuța pentru numărul ecusonului, iar `#confirmation` rămâne gol. Schimbă-l în `OS4821` și trimite din nou: pagina spune `Seat booked for Ida Moreau on SL-102`.

Tichetul tău verifică deja numărul ecusonului. Dar un pasager poate rezerva în continuare cu un număr de ecuson greșit sau fără niciunul, iar stația nu-l poate lăsa la bord.

- Browserul refuză rezervarea cât timp numărul ecusonului nu e două litere mari și patru cifre, așa că nu se rezervă niciun loc.
- Refuză și o rezervare fără număr de ecuson.
- Cu un număr de ecuson corect, rezervarea trece ca înainte.
