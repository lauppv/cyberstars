„Amestecă **până** se îngroașă sosul.” Nu știi de câte ori vei amesteca. Continui cât timp e încă prea subțire. O buclă `for` numără ture pe care le știi dinainte. O buclă `while` continuă cât timp ceva e adevărat, oricâte ture ar fi nevoie.

## `while`

```js
let apa = 10;
let cani = 0;
while (apa >= 3) {
  apa = apa - 3;
  cani = cani + 1;
}
console.log(cani);
```

```text
3
```

Înaintea fiecărei ture, `while` își pune întrebarea. Cât timp răspunsul e `true`, blocul rulează din nou:

- 10 litri: destul pentru o cană, rămân 7, 1 cană;
- 7: încă o cană, rămân 4, 2 căni;
- 4: încă o cană, rămâne 1, 3 căni;
- 1: nu e destul. Bucla se oprește.

Nimeni n-a zis „3 ture”. Bucla a aflat singură.

## Ceva trebuie să se schimbe

O buclă `while` se oprește doar când întrebarea ei devine `false`. Așa că ceva din ea trebuie să schimbe ce verifică întrebarea: aici, `apa` scade la fiecare tură. Dacă nu se schimbă nimic, întrebarea rămâne `true` și bucla nu se termină niciodată. E bucla infinită din partea 2, iar previzualizarea o oprește după 2 secunde.

## Strică-l intenționat

Uită rândul care scade apa:

```js
while (apa >= 3) {
  cani = cani + 1;
}
```

`apa` rămâne 10 pentru totdeauna, așa că bucla nu se oprește niciodată. Verifică fiecare buclă `while`: ce din ea aduce răspunsul mai aproape de `false`?

---

## Misiune: Combustibil

**Ce vei vedea**: sub numărul de zboruri anulate, un paragraf arată combustibilul, iar altul arată cât ține. De exemplu:

```text
Fuel: 100 units, burning 15 a minute
Enough fuel for 6 minutes
```

Rezervorul unei navete ține o cantitate de combustibil, iar motoarele ard aceeași cantitate în fiecare minut. Câte minute întregi poate zbura?

- Sub `#flight-count`, adaugă un paragraf: `Fuel: `, unitățile într-un `span` cu id-ul `fuel-start`, apoi `, burning `, unitățile pe minut într-un `span` cu id-ul `burn-rate`, apoi ` a minute`.
- Sub el, adaugă un paragraf cu id-ul `fuel`.
- Spune `Enough fuel for `, numărul de minute întregi, apoi ` minutes`.
- O buclă `while` calculează asta. Scade combustibilul pentru un minut, cât timp a rămas destul pentru un minut întreg.

Întreabă-te: ce din bucla ta o aduce mai aproape de oprire?
