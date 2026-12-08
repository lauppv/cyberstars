Mama îți trimite un mesaj: „lapte, pâine, ouă, mere”. La magazin, îl citești ca patru lucruri de găsit, nu ca un rând lung. În mintea ta, îl tai la fiecare virgulă. `split` taie la fel un text într-un array.

## `split`

`split` taie un text oriunde găsește separatorul pe care i-l dai și dă înapoi un array cu bucățile:

```js
const cumparaturi = "lapte, paine, oua, mere";
const lucruri = cumparaturi.split(", ");

console.log(lucruri);
console.log(lucruri.length);
```

```text
["lapte", "paine", "oua", "mere"]
4
```

Separatorul însuși a dispărut: nicio bucată nu are virgula sau spațiul. Iar textul rămâne cum era, pentru că `split` dă un array nou.

`split` e opusul lui `join`. `join(", ")` pune separatorul între elemente, iar `split(", ")` taie textul acolo.

## Alți separatori

Separatorul poate fi orice text:

```js
console.log("10:45".split(":"));
console.log("Ana si Mihai si Ioana".split(" si "));
console.log("unu doi".split(" "));
```

```text
["10", "45"]
["Ana", "Mihai", "Ioana"]
["unu", "doi"]
```

Când separatorul nu e în text, n-ai ce tăia. Primești un array cu un singur element: tot textul.

## De la un text la pagină

Cu un array, o buclă poate pune fiecare bucată pe pagină:

```html preview
<p id="culori">rosu, verde, albastru</p>
<ul id="lista-culori"></ul>
<script>
  const culori = document.querySelector("#culori").textContent.split(", ");
  for (const culoare of culori) {
    const element = document.createElement("li");
    element.textContent = culoare;
    document.querySelector("#lista-culori").append(element);
  }
</script>
```

Pagina arată rândul, iar sub el o listă cu trei elemente: rosu, verde, albastru. Schimbă rândul în `rosu, verde, albastru, roz`: lista primește singură un al patrulea element.

## Strică-l intenționat

Taie doar cu o virgulă: `"rosu, verde, albastru".split(",")`. Primești `["rosu", " verde", " albastru"]`: spațiile de după virgule sunt acum la începutul bucăților. Nu se prea văd pe o pagină, dar `" verde" === "verde"` e `false`. Apoi taie doar cu un spațiu, pe `"sosete groase, o caciula"`. Primești patru bucăți, `["sosete", "groase,", "o", "caciula"]`, pentru că spațiul e și între cuvinte. Alege separatorul care e doar între bucățile tale.

---

## Misiune: Dorințe pentru nava de aprovizionare

**Ce vei vedea**: sub panouri, o parte ca „For the next supply ship” arată rândul, apoi o listă cu fiecare dorință, apoi numărul lor:

```text
spare filters, coffee, warm socks, a football

- spare filters
- coffee
- warm socks
- a football

Wishes: 4
```

Echipajul își scrie dorințele pentru următoarea navă de aprovizionare pe un singur rând, cu virgule. Pagina de bord ar trebui să le arate ca listă și să le numere.

- După panouri, adaugă o parte nouă, cu un titlu.
- În ea, un paragraf cu id-ul `wish-list` conține dorințele pe un rând, cu o virgulă și un spațiu între două dorințe.
- Dorințele sunt cele patru din exemplu, în ordinea asta.
- Sub el, adaugă o listă cu id-ul `wishes`, goală în HTML, apoi un paragraf cu id-ul `wish-count`.
- Scriptul pune fiecare dorință din `#wish-list` într-un element de listă din `#wishes`, în aceeași ordine, fără virgule.
- `#wish-count` spune `Wishes: `, apoi câte dorințe sunt.
