Imaginează-ți că suni un prieten și îi povestești despre o poză de pe ecranul tău: „e pisica noastră, adormită într-o cutie de pantofi”. Prietenul tău n-o vede, dar acum știe ce e în ea.

Unii oameni vizitează pagini web fără să le vadă. Sunt nevăzători, iar un **screen reader**, o aplicație, le citește pagina cu voce tare. Când ajunge la o poză, ce ar trebui să spună? Îi spune pagina, cu atributul `alt`.

## `alt`: poza în cuvinte

```html preview
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" />
```

`alt` vine de la **alternative**, adică alternativă: cuvinte care țin locul pozei când n-o poți vedea. Un screen reader spune „O pisică gri adormită într-o cutie de pantofi”. Iar uneori poza nu se poate încărca, pe un telefon lent sau cu o cale greșită. Atunci browserul arată cuvintele din alt acolo unde ar trebui să fie poza.

Și motoarele de căutare îl citesc, ca să știe ce arată o poză.

## Cuvinte bune pentru alt

Scrie ce i-ai spune prietenului la telefon. Fii scurt și spune ce contează în poză:

- bine: `alt="O pisica gri adormita intr-o cutie de pantofi"`
- nu ajută: `alt="cat.svg"`, `alt="poza"`, `alt="imagine cu o pisica"`

Nu trebuie să spui „poză cu”. Screen reader-ul spune deja că e o poză.

## O poză care e doar decor

Unele poze nu au niciun înțeles: o linie frumoasă între două părți, o steluță într-un colț. Să le citești cu voce tare doar ar încurca. Pentru ele, scrie un alt **gol**:

```html preview
<img src="img/line.svg" alt="" />
```

`alt=""` spune „asta e doar decor, sari peste ea”. Nu e același lucru cu a nu avea deloc `alt`. Fără `alt`, un screen reader poate citi în schimb numele fișierului: „line punct s v g”.

## Strică-l intenționat

Strică calea pozei și uită-te la previzualizare:

```html preview
<img src="img/kat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" />
```

Nu vezi poza. Vezi o iconiță stricată cu cuvintele „O pisică gri adormită într-o cutie de pantofi”. Alt-ul și-a făcut treaba. Acum scoate și alt-ul: rămâne doar iconița stricată și nimeni nu știe ce ar trebui să fie acolo. Repară calea la loc.

---

## Misiune: Poze în cuvinte

**Ce vei vedea**: poza stației, ca înainte, și o linie subțire cu o stea între două părți ale paginii.

Fișierul tău `index.html` arată poza stației. În folderul tău `img` mai e o poză nouă, `divider.svg`: o linie subțire cu o stea, doar ca decor.

- Poza stației are cuvinte în `alt` care spun ce arată.
- Poza `img/divider.svg` apare între două dintre părțile tale.
- Linia are un `alt` gol.
