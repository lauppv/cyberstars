Când scrii un mesaj pe telefon, tastatura arată litere. Când suni pe cineva, arată taste mari cu cifre. Telefonul alege tastatura potrivită pentru treabă. O căsuță de pe o pagină web îi poate spune telefonului de ce tastatură are nevoie.

## `type="email"`

Atributul `type` spune ce fel de răspuns primește o căsuță. O căsuță fără `type` primește orice text: e la fel ca `type="text"`. Pentru o adresă de email, există `type="email"`:

```html preview
<label for="mail">Emailul tau</label><br />
<input type="email" id="mail" />
```

Pe un calculator arată ca orice altă căsuță. Pe un telefon, atinge-o: tastatura arată o tastă **@**, gata de folosit, ca nimeni să n-o mai caute.

Și mai e ceva. Browserul verifică adresa înainte să trimită formularul:

```html preview
<form>
  <label for="mail">Emailul tau</label><br />
  <input type="email" id="mail" name="mail" />
  <button>Inscrie-te</button>
</form>
```

Scrie `racheta` și dă click pe **Inscrie-te**. Nu se trimite nimic. Browserul arată un mic mesaj care spune că adresa are nevoie de un @. Acum scrie `racheta@mail.example` și trimite din nou:

```text
Formularul a fost trimis: mail=racheta@mail.example
```

## `type="tel"`

`tel` vine de la telefon:

```html preview
<label for="telefon">Numar de telefon</label><br />
<input type="tel" id="telefon" />
```

Pe un telefon, atinge-o. Primești tastatura cu care suni: cifre mari și tastele `+`, `*` și `#`. Pe asta browserul nu o verifică. Numerele de telefon arată diferit în fiecare țară: cu spații, cu liniuțe, cu un + la început. Așa că orice text e bun.

## Strică-l intenționat

Fă o mică greșeală de scriere în tip:

```html preview
<form>
  <label for="mail">Emailul tau</label><br />
  <input type="emial" id="mail" name="mail" />
  <button>Inscrie-te</button>
</form>
```

Scrie `racheta` și trimite. Se trimite! Browserul nu cunoaște un tip numit `emial`, așa că face o căsuță de text simplă: nicio verificare și nicio tastă @ pe telefon. Un tip greșit nu dă nicio eroare. Verifică cum l-ai scris.

---

## Misiune: Cum te putem găsi?

**Ce vei vedea**: sub nume, o căsuță pentru email și una pentru numărul de telefon, fiecare cu eticheta ei. Completează-le pe toate trei și trimite. Consola de sub pagină spune ceva de genul:

```text
Formularul a fost trimis: passenger=Ida Moreau&email=ida@example.com&phone=+33 6 12 34 56 78
```

Formularul tău de rezervare are o căsuță pentru numele pasagerului și un buton care îl trimite. Stația are nevoie și de un mod de a da de fiecare pasager înainte de zbor.

- Adaugă o căsuță pentru adresa de email, cu id-ul `email`, trimisă ca `email`.
- Pe un telefon, arată tastatura cu @, iar browserul nu trimite o adresă fără @.
- Adaugă o căsuță pentru numărul de telefon, cu id-ul `phone`, trimisă ca `phone`.
- Pe un telefon, arată tastatura pentru apeluri.
- Fiecare căsuță are o etichetă, iar un click pe etichetă pune cursorul în căsuța ei.

Verifică cum ai scris fiecare tip: unul greșit nu dă nicio eroare, doar o căsuță simplă.
