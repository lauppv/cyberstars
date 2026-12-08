Vrei o poză cu prietenii tăi pentru portofel. N-ai printa-o ca un poster mare, ca s-o împăturești de zece ori: ai printa una mică. Iar pentru peretele din camera ta, o poză mică ar arăta neclar. Mărimea potrivită depinde de locul în care merge poza. Și o pagină web poate oferi o poză în mai multe mărimi și poate lăsa browserul să aleagă.

## Un fișier pentru orice ecran

Cursul are o poză cu Pământul în două mărimi: `img/earth-small.jpg`, lată de 640 de pixeli, și `img/earth-large.jpg`, lată de 1280 de pixeli. Cu un singur `src`, fiecare ecran primește același fișier:

```html preview
<img src="img/earth-large.jpg" alt="Pamantul vazut din spatiu" width="640" height="400" />
```

Pe un calculator, fișierul mare arată clar. Dar un telefon arată poza mult mai mică și tot descarcă fișierul mare, de două ori mai lat decât îi trebuie. Asta înseamnă timp și date mobile pe degeaba.

## `srcset`: mărimile pe care le ai

`srcset` înșiră fișierele, fiecare cu lățimea lui în pixeli, scrisă cu un `w`:

```html
<img
  src="img/earth-small.jpg"
  srcset="img/earth-small.jpg 640w, img/earth-large.jpg 1280w"
  sizes="100vw"
  alt="Pamantul vazut din spatiu"
/>
```

`640w` nu schimbă cât de lată apare poza. Îi spune browserului: fișierul ăsta are 640 de pixeli lățime. Cu lățimea fiecărui fișier, browserul poate alege.

`src` rămâne, pentru browserele foarte vechi, care nu știu `srcset`.

## `sizes`: cât de lată apare

Browserul alege fișierul înainte să calculeze așezarea paginii, așa că încă nu știe cât de lată va fi poza. `sizes` îi spune. `100vw` înseamnă toată lățimea ferestrei: `vw` e o sutime din lățimea ferestrei.

Acum browserul face un mic calcul. Într-o fereastră lată de 375 de pixeli, poza are 375 de pixeli lățime, așa că fișierul de 640 e destul. Într-o fereastră lată de 1000 de pixeli, îi trebuie cel de 1280. Browserul ia cel mai mic fișier care e destul de mare.

`sizes` poate depinde și de lățime, ca un media query. `sizes="(max-width: 600px) 100vw, 50vw"` înseamnă toată fereastra pe un ecran îngust și jumătate din ea pe unul mai lat.

## Unde se vede

În previzualizarea din editorul tău, nimic nu spune ce fișier a fost ales, iar poza arată la fel oricum. Asta e ideea: vizitatorul nu observă niciodată. Observă doar datele telefonului și viteza paginii. Testele misiunii tale verifică ce fișier a ales browserul la fiecare lățime.

## Strică-l intenționat

Scrie lățimile invers: `img/earth-small.jpg 1280w, img/earth-large.jpg 640w`. Browserul te crede. Așa că acum un telefon primește fișierul mare, iar un calculator pe cel mic, care arată neclar când umple ecranul. Browserul nu poate verifica numerele: trebuie să fie lățimea adevărată a fiecărui fișier.

---

## Misiune: Pământul văzut de pe stație

**Ce vei vedea**: la sfârșitul părții principale a paginii de bord, un titlu ca „Earth from the station”, poza Pământului, lată cât figura ei, și o legendă sub ea.

Echipajul a făcut o poză cu Pământul de la fereastra stației. Ar trebui să arate clar pe un calculator, fără să oblige un telefon să descarce un fișier mare.

- Adaugă o parte nouă, sub propriul ei titlu.
- Arată poza Pământului ca o singură figură, cu o legendă a ta.
- Poza are un text pentru oamenii care n-o pot vedea.
- Poza e lată cât figura ei.
- Sunt oferite ambele fișiere: `img/earth-small.jpg` (lat de 640 de pixeli) și `img/earth-large.jpg` (lat de 1280 de pixeli).
- Într-o fereastră lată de 640 de pixeli sau mai îngustă, browserul alege fișierul mic. Într-o fereastră mai lată, îl alege pe cel mare.
