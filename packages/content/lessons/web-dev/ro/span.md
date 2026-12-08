Un `div` e o cutie pentru blocuri întregi. Dar uneori vrei să marchezi doar câteva cuvinte **dintr-o** propoziție: un preț, o dată, un nume. Gândește-te la un cerc cu creionul în jurul unui cuvânt de pe o pagină. Cuvântul rămâne unde e, în rândul lui, dar acum e marcat.

## `<span>`

`span` e o cutie pentru câteva cuvinte, într-un rând:

```html preview
<p>Urmatorul meci e <span class="data">sambata</span>.</p>
```

Nimic nu se schimbă pe pagină. Propoziția se citește la fel, pe un rând. Un `span` e **inline**, ca `<strong>` sau `<mark>`, așa că nu începe niciodată un rând nou.

Dar acum CSS-ul îi poate da lui `.data` o culoare. Iar JavaScript-ul îl poate găsi și poate citi „sâmbătă” sau îl poate schimba în „duminică”, fără să atingă restul propoziției.

## `span` sau `strong`?

Ca `div`, `span` nu înseamnă nimic. Dacă cuvintele sunt **importante**, folosește `<strong>`. Dacă le spui mai apăsat, folosește `<em>`. Folosește `span` când ai nevoie doar de un fel de a ajunge la niște cuvinte, pentru aspectul lor sau pentru un script.

## Strică-l intenționat

Folosește în schimb un `div`:

```html preview
<p>Urmatorul meci e <div class="data">sambata</div>.</p>
```

Un `div` e un bloc, așa că taie propoziția în bucăți. Iar un bloc într-un `<p>` nu e voie, așa că browserul chiar închide paragraful mai devreme. Pentru câteva cuvinte dintr-un rând, folosește mereu `span`.

---

## Misiune: Meseriile din carduri

**Ce vei vedea**: cardurile arată exact ca înainte.

Fiecare card spune ceva de genul Job: Pilot. Mai târziu, un script trebuie să citească doar meseria, fără cuvântul „Job:”.

- În fiecare card, meseria în sine, cum ar fi Pilot, fără cuvântul Job, e într-un `span` cu clasa `role`. Lecțiile următoare folosesc numele ăsta.
- Meseria rămâne pe același rând cu Job:.
