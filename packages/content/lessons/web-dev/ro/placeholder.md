„Data nașterii”: scrii `5 mai 2010`, `05.05.2010` sau `2010-05-05`? Un mic exemplu de răspuns, chiar în căsuță, înseamnă că vizitatorul nu trebuie să ghicească.

## `placeholder`

Atributul `placeholder` scrie un indiciu într-o căsuță goală, cu gri deschis:

```html preview
<label for="telefon">Numar de telefon</label><br />
<input id="telefon" placeholder="ex. 0722 123 456" />
```

Dă click în căsuță și scrie o literă: indiciul dispare. Șterge ce ai scris: revine. Indiciul nu face niciodată parte din răspuns. Dacă vizitatorul nu scrie nimic, căsuța e tot goală.

Un indiciu bun e un exemplu de răspuns, nu iar întrebarea: `ex. 0722 123 456`, nu `Scrie numarul de telefon`. (`ex.` înseamnă „de exemplu”.)

## Nu în locul unei etichete

Un placeholder nu e o etichetă, chiar dacă arată ca una:

```html preview
<input id="email" placeholder="Email" />
```

Arată curat, dar:

- indiciul dispare imediat ce scrii, așa că în timp ce scrii nu mai poți verifica pentru ce era căsuța;
- griul deschis e greu de citit pentru mulți oameni;
- unele cititoare de ecran nu-l citesc deloc.

Așa că păstrează eticheta și folosește placeholder-ul doar pentru exemplu.

## Strică-l intenționat

Pune indiciul în căsuță ca `value`:

```html preview
<label for="oras">Oras</label><br />
<input id="oras" value="ex. Brasov" />
```

Acum e închis la culoare, nu gri, și nu dispare când scrii: trebuie să-l ștergi întâi. `value` e un răspuns adevărat, deja scris. Un indiciu stă în `placeholder`.

---

## Misiune: Un nume de exemplu

**Ce vei vedea**: căsuța de sub „Full name” arată un nume inventat, cu gri, de genul `e.g. Ida Moreau`. Dispare imediat ce scrii.

Pasagerii nu sunt siguri cum să-și scrie numele. Întâi prenumele? Cu majuscule?

- Căsuța cu id-ul `passenger` arată un indiciu cu un nume de exemplu.
- Căsuța își păstrează eticheta.
- Căsuța începe goală: indiciul nu e o valoare.
