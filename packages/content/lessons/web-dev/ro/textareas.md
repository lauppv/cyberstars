O căsuță pentru un nume e un singur rând scurt și e de ajuns. Dar dacă un formular întreabă „Povestește-ne despre animalul tău”? Unii scriu trei cuvinte, alții o poveste întreagă. Într-o căsuță de un rând, mare parte din poveste ar fi ascunsă.

## `<textarea>`

O căsuță pentru un text mai lung e un `textarea`:

```html preview
<label for="animal">Povesteste-ne despre animalul tau</label><br />
<textarea id="animal"></textarea>
```

Vezi o căsuță mai mare, înaltă de câteva rânduri. Scrie o propoziție, apoi apasă Enter: începe un rând nou. Poți și să tragi de colțul mic din dreapta jos ca să faci căsuța mai mare.

Spre deosebire de `input`, un textarea are tag de închidere. Textul dintre cele două tag-uri e textul cu care începe căsuța, așa că de obicei îl lași gol.

## `rows`: câte rânduri se văd

`rows` spune câte rânduri arată căsuța deodată:

```html preview
<label for="animal">Povesteste-ne despre animalul tau</label><br />
<textarea id="animal" rows="6"></textarea>
```

Acum vezi șase rânduri. Scrie mai mult de șase și în căsuță apare o bară de derulare.

Cu un `name`, un formular trimite un textarea ca pe orice altă căsuță:

```html preview
<form>
  <label for="animal">Povesteste-ne despre animalul tau</label><br />
  <textarea id="animal" name="animal" rows="4"></textarea><br />
  <button>Trimite</button>
</form>
```

Scrie „Doarme toata ziua.” și dă click pe **Trimite**:

```text
Formularul a fost trimis: animal=Doarme toata ziua.
```

## Strică-l intenționat

Închide textarea-ul cum închizi un `input`:

```html preview
<label for="animal">Povesteste-ne despre animalul tau</label><br />
<textarea id="animal" />
<p>Multumim ca ne-ai scris!</p>
```

Paragraful a dispărut, iar căsuța e plină de cod: `<p>Multumim ca ne-ai scris!</p>`. Un textarea nu se poate închide singur. Browserul așteaptă `</textarea>`, iar tot ce vine până atunci devine textul căsuței.

---

## Misiune: Altceva?

**Ce vei vedea**: o căsuță de genul „Anything we should know?”, înaltă de câteva rânduri. Scrie „Window seat, please. I get cold.” și trimite: rândul din consolă se termină cu `notes=Window seat, please. I get cold.`

Unii pasageri au ceva de spus stației: călătoresc cu o pisică, au nevoie de ajutor cu bagajele, le e frig. Formularul tău de rezervare nu are loc pentru asta.

- Adaugă o căsuță pentru un text mai lung, cu id-ul `notes`, trimisă ca `notes`.
- Are o etichetă care te duce la ea.
- Arată cel puțin trei rânduri deodată.
- Începe goală.
