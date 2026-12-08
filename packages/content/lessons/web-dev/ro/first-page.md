Fiecare site pe care l-ai deschis vreodată e făcut din **pagini web**. Iar o pagină web e doar un **fișier text**, ca o notiță din telefon. Browserul tău citește fișierul și îl transformă în ce vezi: titluri, text, poze, butoane.

Fișierul e scris într-un limbaj numit **HTML**. HTML nu face calcule ca un calculator. El doar **spune ce este fiecare bucată din pagină**: „asta e un titlu”, „asta e un text”.

Gândește-te la un caiet de școală. Titlul unei lecții îl scrii mai mare și îl subliniezi, ca oricine să vadă că e un titlu. HTML face la fel, cu **tag-uri**.

Cuvinte noi în lecția asta:

| Cuvânt  | Ce înseamnă                                                        |
| ------- | ------------------------------------------------------------------ |
| HTML    | Limbajul în care sunt scrise paginile web.                         |
| tag     | Un cuvânt între `<` și `>` care spune ce este o bucată din pagină. |
| element | Tag-ul de deschidere, ce e în el și tag-ul de închidere, împreună. |

## Un tag

Un tag e un cuvânt între `<` și `>`. Iată tag-ul pentru cel mai mare titlu al unei pagini:

```html preview
<h1>Jocurile mele preferate</h1>
```

`h1` vine de la **heading 1**, adică titlul cel mai important. Sub cod vezi pagina pe care o face: cuvintele, mari și îngroșate.

Toate exemplele din lecțiile astea arată așa: codul sus, iar dedesubt pagina pe care o face. Schimbi codul și se schimbă și pagina, așa că încearcă direct acolo. Unele exemple arată doar partea care contează. Apasă **Vezi tot codul** ca să vezi toată pagina.

Uită-te la cele două tag-uri din jurul cuvintelor:

- `<h1>` e **tag-ul de deschidere**. Spune „aici începe un titlu”.
- `</h1>` e **tag-ul de închidere**. E același cuvânt, cu un `/` în față. Spune „aici se termină titlul”.

Tag-ul de deschidere, cuvintele și tag-ul de închidere formează împreună un **element**: o bucată din pagină.

## Editorul și previzualizarea

În dreapta ai propriul tău editor mic:

- în stânga sunt **fișierele** site-ului tău. Deocamdată e unul singur, `index.html`. E pagina pe care un browser o deschide prima;
- **editorul** e locul unde scrii;
- **previzualizarea** îți arată pagina. Se schimbă la o clipă după ce te oprești din scris.

Scrie asta în `index.html` și uită-te la previzualizare:

```html preview
<h1>Salut</h1>
```

Acum schimbă `Salut` cu numele tău. Se schimbă și previzualizarea. Așa lucrezi aici: scrii, te uiți, schimbi, te uiți din nou.

## Strică-l intenționat

Ce se întâmplă dacă uiți `/` din tag-ul de închidere?

```html preview
<h1>Salut<h1>
```

Browserul crede că ai deschis un al doilea titlu și că nu l-ai închis pe niciunul. Pe pagina asta s-ar putea să nu vezi mare diferență. Dar când scrii mai mult dedesubt, tot ce vine după devine și el un titlu mare. Încearcă, apoi pune `/` la loc.

Și dacă lași tag-urile deoparte?

```html preview
Salut
```

Cuvântul tot apare, dar mic și simplu. Fără tag, browserul nu știe că ar trebui să fie un titlu.

---

## Misiune: Dă un nume stației

**Ce vei vedea**: un titlu mare și îngroșat care îi întâmpină pe oameni pe stația ta, cu cuvintele tale. De exemplu:

```text
Welcome to Orion Station        (mare si ingrosat)
```

Construiești pagina principală a unei stații spațiale, câte o lecție pe rând. Fiecare lecție îi adaugă ceva. Site-ul stației e în engleză, așa că scrie textele lui în engleză. Fișierul tău `index.html` e gol deocamdată.

- Pagina are un titlu făcut cu `<h1>`.
- Titlul are în el cuvintele tale.
