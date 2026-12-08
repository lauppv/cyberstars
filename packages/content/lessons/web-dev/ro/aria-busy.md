Suni un prieten și îl întrebi ceva. Îți spune: „Stai, mă uit.” Nu închizi. Și nu crezi că liniștea înseamnă „nu știu”. Aștepți, pentru că prietenul ți-a spus că e ocupat. O pagină îi poate spune același lucru unui cititor de ecran.

Ține minte: un **cititor de ecran** e o aplicație care citește pagina cu voce tare, pentru oamenii care nu văd ecranul.

## O listă care nu e gata

În curând trackerul își va lua navele de departe, prin internet. Asta durează o clipă: jumătate de secundă, uneori mai mult. În clipa aceea lista e goală. Apoi se umple, poate câte un card pe rând.

Dacă vezi pagina, doar aștepți cardurile. Un cititor de ecran e diferit. Citește ce e pe pagină imediat ce apare. Ar putea citi o listă goală sau doar primul card. Cel care ascultă ar crede că asta e tot.

## `aria-busy`

`aria-busy="true"` înseamnă: partea asta a paginii încă se schimbă, așa că așteaptă înainte s-o citești.

```html
<ul id="rezultate" aria-busy="true"></ul>
```

Când un cititor de ecran o găsește, așteaptă până partea nu mai e ocupată. Apoi citește toată partea. Când a sosit totul, un script schimbă valoarea în `aria-busy="false"`. Vei scrie scriptul ăsta într-o lecție mai încolo.

`aria-busy` nu schimbă nimic pe ecran:

```html preview
<!-- show -->
<p aria-live="polite">Se incarca rezultatele...</p>
<ul aria-busy="true"></ul>
<!-- /show -->
```

Ce vezi? Doar rândul „Se incarca rezultatele...”. Lista e acolo, dar e goală, iar ochii tăi nu-și pot da seama că e ocupată. De asta pagina are nevoie și de rând. Rândul are `aria-live`, pe care l-ai întâlnit pe pagina de setări. Așa că un cititor de ecran citește rândul și de fiecare dată când îl schimbă un script.

Cele două lucrează împreună. Rândul le spune **tuturor** ce se întâmplă. `aria-busy` îi spune unui cititor de ecran să aștepte lista.

## Strică-l intenționat

Pune `aria-busy="true"` pe tot `<main>`-ul, nu pe listă. Ecranul nu se schimbă. Dar acum un cititor de ecran așteaptă tot ce e în `<main>`: titlul, rândul de încărcare și lista. Cât se încarcă pagina, nu spune absolut nimic. Așa că marchează doar partea care încă se schimbă.

Apoi scrie `aria-busy="yes"`. Din nou, ecranul nu se schimbă. Dar browserul știe doar `"true"` și `"false"`. Pentru orice altă valoare, se poartă ca și cum partea nu e ocupată, așa că cititorul de ecran nu așteaptă.

---

## Misiune: Trackerul se încarcă

**Ce vei vedea**: sub prima propoziție a trackerului, un rând care spune ceva ca `Loading the starships...`. Sub el, lista navelor, încă goală.

Navele încă nu vin, dar trackerul poate spune deja că sunt pe drum. Deschide `tracker.html`.

- Deasupra listei cu id-ul `ships`, adaugă un paragraf cu id-ul `tracker-status`.
- Textul paragrafului conține cuvântul `Loading`.
- Un cititor de ecran citește paragraful de fiecare dată când se schimbă, politicos: întâi termină ce spune.
- Lista cu id-ul `ships` spune că încă se încarcă.
- Nimic altceva de pe pagină nu spune că e ocupat.
- Lista rămâne goală deocamdată, iar cardul navei rămâne în `<template>`-ul lui.
