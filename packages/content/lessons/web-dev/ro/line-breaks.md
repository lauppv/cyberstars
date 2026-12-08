O adresă de pe un plic e un singur lucru, dar o scrii pe mai multe rânduri: numele, strada, orașul. La fel e o poezie: o singură poezie, multe rânduri scurte.

Aici ar fi greșit să faci din fiecare rând un paragraf separat. E o singură adresă, nu trei idei. Ce vrei e un rând nou **în** paragraf.

## `<br>`

`<br>` vine de la **break**: o întrerupere de rând. E ca atunci când apeși Enter, doar că pe ăsta browserul îl ascultă:

```html preview
<p>
  Ana Popescu<br />
  Strada Florilor 12<br />
  Cluj-Napoca
</p>
```

Un paragraf, trei rânduri. La fel ca `<meta>`, `<br>` nu are nimic în el, așa că nu are tag de închidere. Poți scrie `/` înainte de `>` sau îl poți lăsa deoparte.

După ultimul rând nu e niciun `<br>`. Paragraful se termină acolo oricum.

## Când să nu-l folosești

`<br>` e pentru rândurile noi care fac parte chiar din text: o adresă, o poezie, versurile unui cântec. **Nu** e pentru a pune spațiu între lucruri.

```html preview
<p>Fa-ti ordine in camera.</p>
<br />
<br />
<p>Da-i de mancare pisicii.</p>
```

Asta mută al doilea paragraf mai jos, dar e unealta greșită. Paragrafele sunt idei diferite, așa că `<p>` pune deja spațiu între ele. Mai târziu, CSS-ul te va lăsa să alegi exact cât spațiu vrei. Multe `<br>`-uri sunt greu de schimbat și nu înseamnă nimic.

Iar dacă fiecare rând e o idee separată, cum sunt regulile stației tale, păstrează-le ca paragrafe diferite.

## Strică-l intenționat

Scrie adresa doar cu Enter-uri, fără niciun `<br>`:

```html preview
<p>
  Ana Popescu
  Strada Florilor 12
  Cluj-Napoca
</p>
```

Ai văzut asta în lecția trecută: Enter-urile devin spații, iar toată adresa apare pe un singur rând.

---

## Misiune: Adresa stației

**Ce vei vedea**: în prima ta parte, sub About the Station, adresa stației pe trei rânduri. De exemplu:

```text
Orbital Station 7
Docking Ring B
Low Earth Orbit
```

Fișierul tău `index.html` are părțile lui și regulile de la final. Vizitatorii trebuie să știe și unde să te găsească.

- Prima ta parte `<h2>` are adresa stației.
- Toată adresa e într-un singur paragraf.
- Adresa apare pe cel puțin trei rânduri.
