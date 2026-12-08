Forma de prăjituri așteaptă în sertar de la prima lecție a trackerului. Acum a venit aluatul: cinci nave. E timpul să faci câte o prăjitură pentru fiecare.

## Conținutul șablonului

Un `<template>` ține ce e în el într-un loc separat: `content`-ul lui. Găsești șablonul ca pe orice element, iar `content`-ul lui ține cardul:

```js
const forma = document.querySelector("#sablon-card");
console.log(forma.content);
```

Cardul nu e pe pagină, așa că nu poți pune același card de cinci ori pe pagină. Îți trebuie o **copie** pentru fiecare.

## `cloneNode(true)`

`cloneNode(true)` face o copie a unui element, cu tot ce e în el (`true` înseamnă „cu tot ce e înăuntru”). Copiază conținutul șablonului, completează copia și adaug-o în listă:

```html preview
<ul id="animale"></ul>
<template id="sablon-animal">
  <li class="animal"><strong class="animal-nume">Nume</strong>, <span class="animal-fel">fel</span></li>
</template>
<script>
  const animale = [
    { nume: "Rex", fel: "caine" },
    { nume: "Tom", fel: "pisica" },
  ];
  const forma = document.querySelector("#sablon-animal");
  const lista = document.querySelector("#animale");

  for (const animal of animale) {
    const card = forma.content.cloneNode(true);
    card.querySelector(".animal-nume").textContent = animal.nume;
    card.querySelector(".animal-fel").textContent = animal.fel;
    lista.append(card);
  }
</script>
```

Primești două elemente de listă: „**Rex**, caine” și „**Tom**, pisica”. Adaugă un al treilea animal în array și apare un al treilea element. HTML-ul unui card e scris o singură dată, în șablon, iar scriptul doar completează cuvintele.

`card.querySelector` caută doar în copia aceea, așa că fiecare copie își primește numele ei. Și folosește `textContent`, nu `innerHTML`: numele vin de la alt calculator, iar din Crew Directory știi ce face `innerHTML` cu un text pe care nu-l controlezi.

## Strică-l intenționat

Lasă deoparte `cloneNode(true)` și adaugă chiar `forma.content`. Primul card apare, apoi următoarele nu: conținutul s-a **mutat** în listă, iar șablonul e gol acum. Copiază mereu. Apoi uită un rând cu `querySelector`: fiecare card păstrează acolo textul șablonului, ca „fel”.

---

## Misiune: Sosesc navele

**Ce vei vedea**: sub rândul de încărcare, câte un card pentru fiecare navă, în ordinea API-ului: Aurora, Cargo, Docked, apoi Comet Runner, Explorer, On the way și tot așa. Rândul spune `5 starships near the station`.

Trackerul știe câte nave sunt. Acum arată-le, cu șablonul pe care l-ai scris.

- Pentru fiecare navă trimisă de API, `loadShips` adaugă o copie a șablonului `ship-template` în lista `ships`.
- Fiecare card arată numele navei în `.ship-name`, clasa ei în `.ship-class` și starea ei în `.ship-status`.
- Șablonul rămâne cum era, așa că și nava următoare primește un card.

`append` mută ce îi dai: dă-i o copie.
