Înainte să mergi la cumpărături, faci o listă: lapte, pâine, mere. Fiecare lucru e pe rândul lui, de multe ori cu un punct în față. Nimeni nu o scrie ca pe o propoziție lungă. Și paginile web au liste, făcute exact pentru asta.

## `<ul>` și `<li>`

O listă e un element `ul`, de la **unordered list**, adică listă neordonată. Fiecare lucru din ea e un `li`: un **list item**, adică element de listă.

```html preview
<ul>
  <li>Lapte</li>
  <li>Paine</li>
  <li>Mere</li>
</ul>
```

Browserul pune un punct, numit **bulină**, înaintea fiecărui element și mută lista puțin la dreapta. „Neordonată” înseamnă că ordinea nu contează: merele înaintea pâinii e la fel de bine.

## De ce nu paragrafe?

Ai putea scrie trei paragrafe și poate chiar ar arăta aproape la fel. Dar o listă **spune** că lucrurile astea merg împreună și câte sunt. Un screen reader spune „listă, 3 elemente” înainte să le citească, așa că cel care ascultă știe ce urmează. Paragrafele nu-i spun asta.

## Doar elemente în ea

Un `ul` ține elemente `li` și nimic altceva. Orice vrei în listă merge **într-un** `li`: text, un link, chiar și o poză.

```html preview
<ul>
  <li><a href="sah.html">Sah</a></li>
  <li>Carti</li>
</ul>
```

## Strică-l intenționat

Uită `<li>`-urile:

```html preview
<ul>
  Lapte
  Paine
  Mere
</ul>
```

Nicio bulină, iar toate cuvintele sunt pe un rând. Fără elementele lui, un `ul` e doar o cutie cu cuvinte împrăștiate.

---

## Misiune: Lista echipajului

**Ce vei vedea**: pe `crew.html`, sub titlul și paragraful paginii, o parte Crew cu o listă de nume. De exemplu:

```text
Crew

• Mara Vega
• Tomas Okafor
• Ines Lindqvist
• Kenji Arano
```

`crew.html` are nevoie de cea mai importantă parte a ei: cine e la bord.

- Adaugă o parte numită Crew, cu un titlu cu un nivel sub titlul paginii.
- Sub el, adaugă o listă cu id-ul `crew`. Lecțiile următoare folosesc id-ul ăsta.
- Lista are cel puțin patru membri ai echipajului.
- Fiecare element are un singur nume.
