Citești o rețetă pe internet și are un link spre „cum bați ouăle”. Dai clic și citești. Și apoi... unde era rețeta? Dacă linkul s-a deschis într-un **tab nou**, rețeta e încă acolo, în tab-ul ei, și te așteaptă.

## `target="_blank"`

Adaugă atributul `target` cu valoarea `_blank`, iar linkul se deschide într-un tab nou:

```html preview
<a href="https://en.wikipedia.org/wiki/Chess" target="_blank">Citeste despre sah</a>
```

Linkul arată exact la fel. Doar clicul merge altfel: se deschide un tab nou cu celălalt site, iar pagina ta rămâne deschisă în tab-ul ei.

Un link poate avea mai multe atribute. Toate merg în tag-ul de deschidere, unul după altul, cu un spațiu între ele. Ordinea lor nu contează.

## `rel="noopener"`

Când adaugi `target="_blank"`, pune lângă el și `rel="noopener"`:

```html preview
<a href="https://en.wikipedia.org/wiki/Chess" target="_blank" rel="noopener">Citeste despre sah</a>
```

Fără el, pagina din tab-ul nou poate ajunge la tab-ul tău și îl poate schimba. De exemplu, poate trimite tab-ul tău spre o copie falsă a site-ului tău. Browserele noi te protejează oricum, dar cele vechi nu. `noopener` taie legătura asta.

## Când să-l folosești

Un tab nou e bun pentru un link spre **alt site**, când vrei ca vizitatorul să se întoarcă după aceea pe pagina ta.

Pentru linkurile dintre paginile tale, păstrează același tab. Vizitatorii se așteaptă la asta, iar atunci butonul Înapoi al browserului merge cum cred ei. Dacă fiecare link deschide un tab nou, oamenii ajung cu o grămadă de taburi pe care nu le-au vrut.

## Strică-l intenționat

Scrie `target="blank"`, fără `_`:

```html preview
<a href="https://en.wikipedia.org/wiki/Chess" target="blank">Citeste despre sah</a>
```

Primul clic pare să meargă: deschide un tab nou. Dar acum tab-ul ăla se numește „blank”. Orice alt link cu `target="blank"` se deschide în **același** tab și înlocuiește ce era acolo. `_` contează.

---

## Misiune: Rămâi pe pagină

**Ce vei vedea**: linkul arată la fel ca înainte. Pe un site adevărat, un clic deschide celălalt site într-un tab nou, iar pagina ta rămâne deschisă.

Fișierul tău `index.html` are un link spre o pagină despre stațiile spațiale. Un vizitator care îl urmează nu trebuie să piardă pagina stației tale.

- Linkul spre celălalt site se deschide într-un tab nou.
- Linkul are și `rel="noopener"`.
