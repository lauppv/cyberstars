Pe calculatorul tău, fișierele le ții în foldere: pozele într-un folder, temele în altul, și foldere în foldere. Un site e la fel. Când crește, fișierele lui merg în foldere ca să le poți găsi, cum sunt pozele tale în `img`.

Ca să ajungă la un fișier, un link sau o poză folosește **calea** lui: drumul până la fișier, pornind de la pagina pe care ești.

## Într-un folder

Ai folosit deja una: `img/station.svg` înseamnă „intră în folderul `img` și ia de acolo `station.svg`”. Fiecare `/` e un pas într-un folder.

```html preview
<a href="jocuri/sah.html">Sah</a>
```

De pe `index.html`, linkul ăsta intră în folderul `jocuri` și deschide `sah.html`.

## Afară dintr-un folder: `../`

Acum ești **pe** `jocuri/sah.html`, în folderul `jocuri`. Foaia de stil e în afara folderului, lângă `index.html`. Cum ajungi acolo?

`../` înseamnă „urcă un folder, ieși din folderul în care sunt”:

```html
<link rel="stylesheet" href="../style.css" />
<img src="../img/logo.svg" alt="Logo-ul clubului" />
<a href="../index.html">Acasa</a>
```

De pe `jocuri/sah.html`:

- `../style.css`: ieși din `jocuri` și ia `style.css`;
- `../img/logo.svg`: ieși din `jocuri`, apoi intră în `img`;
- `../index.html`: ieși și ia pagina principală.

O cale pornește mereu **de la pagina în care e scrisă**. Așa că același fișier poate avea nevoie de căi diferite de pe pagini diferite: `style.css` de pe `index.html`, dar `../style.css` de pe `jocuri/sah.html`.

Ca să faci un folder, folosește **New folder** din lista de fișiere. Ca să pui o pagină în el, fă fișierul în folder.

## Strică-l intenționat

Pe `jocuri/sah.html`, pune linkul spre foaia de stil ca și cum ai fi pe pagina principală:

```html
<link rel="stylesheet" href="style.css" />
```

Browserul caută `jocuri/style.css`, iar fișierul ăla nu există. Pagina apare simplă, negru pe alb, fără nicio eroare. Când o pagină dintr-un folder își pierde stilul sau pozele, verifică-i căile. Probabil au nevoie de un `../`.

---

## Misiune: Pagina comandantei

**Ce vei vedea**: pe lista echipajului, un link deschide pagina comandantei. Are numele ei ca titlu, poza stației, același albastru de noapte ca celelalte pagini și un link înapoi la lista echipajului.

Comandanta stației primește o pagină a ei, într-un folder nou pentru paginile echipajului.

- Într-un folder numit `people` e o pagină `vega.html`.
- `vega.html` e o pagină întreagă, cu un nume pentru tab-ul ei.
- Cel mai mare titlu al ei e numele comandantei.
- Folosește `style.css`-ul site-ului.
- Arată poza `img/station.svg`.
- `crew.html` are link spre ea.
- Are link înapoi spre `crew.html`.
