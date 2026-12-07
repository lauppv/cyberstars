Vrei să-i explici HTML unui prieten, pe o pagină: „un paragraf începe cu `<p>`”. Dar browserul citește `<p>` ca pe un tag adevărat. Începe un paragraf, iar `<p>`-ul pe care voiai să-l arăți a dispărut. Cum arăți un `<` pe o pagină?

## `&lt;` și `&gt;`

O **entitate** e un cod scurt pe care browserul îl arată ca pe un semn. Începe cu `&` și se termină cu `;`:

- `&lt;` arată `<` („lt” vine de la **l**ess **t**han, adică „mai mic decât”);
- `&gt;` arată `>` („gt” vine de la **g**reater **t**han, adică „mai mare decât”).

```html preview
<p>Un paragraf incepe cu &lt;p&gt; si se termina cu &lt;/p&gt;.</p>
```

Pagina arată tagurile ca text: „Un paragraf incepe cu <p> si se termina cu </p>.” Browserul nu vede niciodată un tag adevărat, doar semnele.

## `&amp;`

Acum chiar `&` e special, pentru că începe o entitate. Ca să arăți un `&`, scrie entitatea lui, `&amp;`:

```html preview
<h2>Clubul Rock &amp; Roll</h2>
<p>Ne vedem in Sala 4 &amp; Sala 5.</p>
```

Pagina arată „Clubul Rock & Roll” și „Sala 4 & Sala 5”.

Un `&` singur apare de multe ori bine, când browserul vede că acolo nu începe nicio entitate. Dar nu mereu. Dacă literele de după el sunt numele unei entități, primești un semn în loc. Încearcă asta:

```html preview
<p>Cafeneaua &copy noastra e deschisa.</p>
<p>Cafeneaua &amp;copy noastra e deschisa.</p>
```

`&copy` e entitatea pentru ©, așa că primul rând arată „Cafeneaua © noastra”. Doar `&amp;` e mereu un `&`.

## Strică-l intenționat

Scrie tagurile așa cum sunt:

```html preview
<p>Un paragraf incepe cu <p> si se termina cu </p>.</p>
```

Propoziția se rupe în bucăți pe trei rânduri, iar tagurile pe care voiai să le arăți au dispărut. Browserul le-a făcut paragrafe adevărate.

---

## Misiune: HTML pe o pagină din wiki

**Ce vei vedea**: pagina wiki-ului arată asta după cele două intrări:

```text
Tools & Spare Parts
Coming soon: everything we need to fix the station, and where to find it.

To add a page to the wiki, copy an entry from <article> to </article> and change its words.
```

Echipajul vrea să-și adauge propriile pagini în wiki. Iar Tomas Okafor, inginerul, scrie o pagină nouă.

- Lista wiki-ului are o a treia intrare, `Tools & Spare Parts`.
- Are o propoziție care spune că vine în curând și încă niciun link.
- Sub listă, un rând îi spune echipajului cum să adauge o pagină în wiki.
- Rândul ăsta arată pe pagină tagurile `<article>` și `</article>`, cu semnele lor.

Fiecare entitate se termină cu un `;`.
