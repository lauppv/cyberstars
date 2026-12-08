Pe firma unei cafenele e o ceșcuță lângă cuvântul „Cafenea”. Ceșcuța te ajută să găsești localul de peste drum. Dar dacă un prieten îți citește firma la telefon, spune „Cafenea”, nu „poză cu o ceșcuță, Cafenea”. Unele lucruri de pe o pagină sunt doar pentru ochi, iar un cititor de ecran ar trebui să treacă peste ele.

## Și iconițele sunt citite

Un cititor de ecran citește fiecare caracter, și simbolurile:

```html preview
<button type="button">★ Favorite</button>
```

Spune ceva ca „black star, Favorite, buton”. Steaua îi ajută pe cei care o văd, dar citită cu voce tare e doar zgomot. Iar un emoji are des un nume lung, ca „față zâmbitoare cu ochelari de soare”.

## `aria-hidden="true"`

`aria-hidden="true"` ascunde un element de cititoarele de ecran, și doar de ele. Pagina arată exact la fel. Pune iconița într-un `<span>` al ei, ca s-o poți ascunde singură:

```html preview
<button type="button"><span aria-hidden="true">★</span> Favorite</button>
```

Ochiul vede tot steaua. Un cititor de ecran spune doar „Favorite, buton”.

## Doar ce ochiul n-are nevoie să spună

`aria-hidden` e pentru lucrurile care nu adaugă nimic în cuvinte: o iconiță lângă cuvântul ei, o decorațiune, o linie între părți. Nu-l folosi niciodată pe ceva al cărui înțeles se vede doar cu ochii. O iconiță **singură** într-un buton, fără niciun cuvânt lângă ea, ar lăsa un buton fără niciun nume.

Pentru o poză știi celălalt mod: `alt=""` pe un `<img>` care e doar decorațiune. `aria-hidden` face la fel pentru orice altceva.

## Strică-l intenționat

Pune `aria-hidden="true"` pe tot butonul:

```html
<button type="button" aria-hidden="true">★ Favorite</button>
```

Butonul se vede în continuare și merge în continuare cu mouse-ul. Dar pentru un cititor de ecran a dispărut: un vizitator nevăzător nu află niciodată că există și poate chiar să ajungă pe el cu Tab și să nu audă nimic. Apoi ascunde cuvântul împreună cu iconița, `<span aria-hidden="true">★ Favorite</span>`. Acum butonul nu mai are niciun nume. Ascunde doar iconița.

---

## Misiune: Iconițe pentru teme

**Ce vei vedea**: butoanele spun `☀ Light`, `☾ Dark` și `System`.

Butoanele de temă sunt doar cuvinte. O iconiță le-ar face mai ușor de găsit, fără să le facă pe cititoarele de ecran să spună mai mult.

- Butonul Light și butonul Dark primesc fiecare câte o iconiță înaintea cuvântului lor. Tu alegi iconițele.
- Un cititor de ecran trece peste iconițe.
- Un cititor de ecran citește în continuare cuvântul fiecărui buton: Light, Dark, System.
- Un cititor de ecran poate citi în continuare butoanele în sine, iar butonul System e tot apăsat.
