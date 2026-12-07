Cauți „rețetă de clătite” și primești zece rezultate. Sub fiecare titlu albastru sunt două rânduri despre pagină. Rândurile alea hotărăsc pe care o deschizi. De foarte multe ori, pagina le-a scris singură.

## `<meta name="description">`

O **descriere** e o propoziție despre pagină, într-un tag `<meta>` din `<head>`. Tagul are un `name`, `description`, iar propoziția merge în `content`-ul lui:

```html
<head>
  <meta charset="UTF-8" />
  <meta name="description" content="Clatite usoare pentru patru oameni, cu oua, lapte si faina, gata in 15 minute." />
  <title>Clatite</title>
</head>
```

Pe pagină nu apare nimic. Descrierea e pentru **motoarele de căutare**, site-urile ca Google care găsesc pagini pentru tine. Ele o arată sub titlul paginii:

```text
Clatite
Clatite usoare pentru patru oameni, cu oua, lapte si faina, gata in 15 minute.
```

Și aplicațiile de chat o arată de multe ori, sub un link pe care ți-l trimite cineva.

## O pagină, o descriere

Fiecare pagină primește propria descriere: o propoziție sau două care spun ce găsește cititorul pe **pagina aia**. Ține-o scurtă, cel mult vreo 150 de litere și spații. Un motor de căutare taie una mai lungă cu `...`.

O pagină despre ziua sportului de la o școală și o pagină despre biblioteca ei au nevoie de descrieri diferite, chiar dacă sunt pe același site:

```html
<meta name="description" content="Ziua sportului la Scoala Nord: cursele, orele si cum te inscrii." />
```

```html
<meta name="description" content="Biblioteca Scolii Nord: programul si cum imprumuti o carte." />
```

## Strică-l intenționat

Copiază descrierea paginii principale pe fiecare pagină a unui site. Acum caută biblioteca: rezultatul spune „Bine ai venit la Scoala Nord”, ca toate celelalte. Nimeni nu-și poate da seama din căutare care rezultat e biblioteca. O descriere care se potrivește pe orice pagină nu ajută pe niciuna.

---

## Misiune: Într-o căutare

**Ce vei vedea**: o căutare arată lista echipajului așa:

```text
Crew Directory
Meet the crew of Orbital Station 7: who they are, what they do and how many hours they work.
```

Cineva caută stația. Paginile tale apar, dar cu ce rânduri a ales din ele motorul de căutare.

- Fiecare pagină are propria descriere, în `<head>`-ul ei: o propoziție sau două despre ce e pe pagina aia.
- Fiecare descriere numește subiectul paginii ei.
- Descrierea paginii echipajului numește echipajul, iar cea a paginii comandantului o numește pe Vega.
- Descrierea orarului numește zborurile, iar cea a paginii de îmbarcare numește rezervarea sau un loc.
- Descrierea wiki-ului numește wiki-ul, iar cea a fiecărei pagini din wiki își numește propriul subiect.
