Deocamdată, numerele pentru oxigen stau în `crew.js`. Dar când echipajul primește butelii noi, ar prefera să schimbe pagina decât să se uite într-un script. Numerele pot sta pe pagină, iar scriptul le poate citi de acolo. Numai că e o problemă.

## Tot ce e pe pagină e text

`textContent` dă mereu un string, chiar și când arată ca un număr:

```html preview
<p>Membri: <span id="membri">12</span></p>
```

```js
const membri = document.querySelector("#membri").textContent;
console.log(membri + 1);
```

```text
121
```

`membri` e stringul `"12"`, așa că `+ 1` lipește: `"121"`. Ca să faci calcule cu el, trebuie întâi să devină un număr adevărat.

## `Number()`

```js
const membri = Number(document.querySelector("#membri").textContent);
console.log(membri + 1);
```

```text
13
```

`Number("12")` transformă stringul în numărul 12. Acum `+` adună.

## `NaN`: nu e un număr

Și dacă textul nu e deloc un număr?

```js
console.log(Number("doisprezece"));
```

```text
NaN
```

`NaN` înseamnă **Not a Number**: JavaScript a încercat și n-a reușit. Orice calcul cu `NaN` în el dă tot `NaN`. Când vezi `NaN` pe pagină, uită-te la textul pe care l-ai transformat în număr. Poate are un cuvânt în el sau e elementul greșit.

## Strică-l intenționat

Citește tot paragraful, nu span-ul:

```js
const membri = Number(document.querySelector("p").textContent);
```

Primești `NaN`. Textul e „Membri: 12”, iar „Membri:” nu e un număr. De aceea numerele de pe o pagină stau în `span`-ul lor: ca un script să poată citi doar numărul.

---

## Misiune: Oxigenul pe pagină

**Ce vei vedea**: `crew.html` arată rândurile astea sub rândul de stare:

```text
Oxygen tanks: 7, each lasting 20 hours.
Oxygen lasts 140 hours
```

Numerele pentru oxigen se mută din `crew.js` în `crew.html`, unde echipajul le poate schimba.

- `crew.html` are un paragraf cu numărul de butelii într-un `span` cu id-ul `tanks`.
- Același paragraf are orele pentru fiecare butelie într-un `span` cu id-ul `tank-hours`.
- Sub el, scriptul scrie într-un paragraf cu id-ul `oxygen` cât ține oxigenul: `Oxygen lasts 140 hours`.
- Scriptul calculează asta din cele două numere de pe pagină. Când se schimbă ele, se schimbă și propoziția.
