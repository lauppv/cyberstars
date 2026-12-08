La ușa unei petreceri de ziua cuiva, cineva ține lista invitaților. Când ajungi, te întreabă două lucruri. Ești pe listă? Și dacă ești, unde, ca să-ți bifeze numele? Un array poate răspunde la ambele întrebări.

Știi `includes` și `indexOf` pe un text, de la Boarding Form. Array-urile au metode cu aceleași nume și merg aproape la fel.

## `includes`: e în array?

`includes` răspunde `true` sau `false`:

```js
const invitati = ["Ana", "Mihai", "Ioana", "Radu"];

console.log(invitati.includes("Ioana"));
console.log(invitati.includes("Maria"));
```

```text
true
false
```

Ioana e unul dintre elemente, iar Maria nu e. Pe un text, `includes` caută o bucată din text. Pe un array, caută un element întreg: `invitati.includes("Io")` e `false`, pentru că niciun invitat nu se numește doar „Io”.

## `indexOf`: unde e?

`indexOf` dă indexul elementului: locul lui, numărat de la 0:

```js
const invitati = ["Ana", "Mihai", "Ioana", "Radu"];

console.log(invitati.indexOf("Ioana"));
console.log(invitati.indexOf("Maria"));
```

```text
2
-1
```

Ioana e al treilea invitat, așa că indexul ei e 2: Ana e 0, Mihai 1, Ioana 2. Maria nu e acolo, iar `indexOf` spune asta cu `-1`, un loc pe care nu-l poate avea niciun element.

Un om numără de la 1, nu de la 0. Ca să spui „numărul 3 pe listă”, adună 1 la index.

## Amândouă împreună

`includes` se citește bine într-un `if`, iar `indexOf` spune unde:

```js
const invitati = ["Ana", "Mihai", "Ioana", "Radu"];

if (invitati.includes("Mihai")) {
  console.log(`Mihai e invitatul numarul ${invitati.indexOf("Mihai") + 1}`);
} else {
  console.log("Mihai nu e invitat");
}
```

```text
Mihai e invitatul numarul 2
```

## Strică-l intenționat

Verifică un nume cu alte majuscule: `invitati.includes("mihai")`. Răspunsul e `false`. Pentru JavaScript, `"mihai"` și `"Mihai"` sunt două texte diferite, așa că elementul trebuie să se potrivească exact, literă cu literă.

Apoi uită `+ 1` și scrie locul: „Mihai e invitatul numarul 1”, dar Mihai e al doilea invitat. Ține minte ce numărătoare îți trebuie: indexul pentru JavaScript, de la 1 pentru oameni.

---

## Misiune: E comandantul de serviciu?

**Ce vei vedea**: sub numele celor de serviciu, pagina de bord spune:

```text
Commander Vega is on duty, number 1 on the list.
```

Când Vega nu e pe listă, spune:

```text
Commander Vega is off duty today.
```

Prima întrebare a echipajului în fiecare dimineață: e comandantul Vega de serviciu azi? Pagina de bord ar trebui să răspundă din lista celor de serviciu.

- Pagina de bord primește propriul script, `dashboard.js`, care rulează după ce pagina e citită.
- Sub lista `#on-duty`, adaugă un paragraf cu id-ul `duty-check`.
- Scriptul pune numele din lista `#on-duty` într-un array, câte un element pentru fiecare nume. Cu lista ta din lecțiile trecute, Vega e numărul 1.
- Când array-ul conține `Vega`, paragraful spune `Commander Vega is on duty, number `, apoi locul lui Vega pe listă, numărat de la 1, apoi ` on the list.`
- Altfel, spune `Commander Vega is off duty today.`

Un index numără de la 0, iar echipajul numără de la 1.
