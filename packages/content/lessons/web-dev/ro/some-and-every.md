Înainte de o excursie cu școala, profesoara pune două întrebări diferite. „A uitat cineva pachetul cu mâncare?”: un singur copil ajunge pentru un da. „Și-a adus toată lumea acordul semnat de acasă?”: o singură hârtie lipsă ajunge pentru un nu. Array-urile au câte o metodă pentru fiecare întrebare.

## `some`: e vreunul?

`some` răspunde `true` când **măcar un** element se potrivește cu întrebarea lui:

```js
const pachete = ["sandvis", "paste", "nimic", "salata"];

console.log(pachete.some((pachet) => pachet === "nimic"));
console.log(pachete.some((pachet) => pachet === "pizza"));
```

```text
true
false
```

Un copil n-are pachet, așa că primul răspuns e da. Nimeni n-are pizza, așa că al doilea răspuns e nu. `some` se oprește la primul element care se potrivește: n-are nevoie să caute mai departe.

## `every`: sunt toate?

`every` răspunde `true` doar când **toate** elementele se potrivesc:

```js
const acorduri = [true, true, false, true];

console.log(acorduri.every((acord) => acord === true));
```

```text
false
```

Lipsește o hârtie, așa că nu o are toată lumea. `every` se oprește la primul element care nu se potrivește.

## Cu obiecte

Amândouă primesc același fel de întrebare ca `filter` și `find`, așa că merg și pe obiecte:

```js
const jucatori = [
  { nume: "Ana", varsta: 12 },
  { nume: "Mihai", varsta: 14 },
  { nume: "Ioana", varsta: 13 },
];

if (jucatori.every((jucator) => jucator.varsta >= 12)) {
  console.log("Toti pot intra in echipa");
}
if (jucatori.some((jucator) => jucator.varsta > 13)) {
  console.log("Cineva are peste 13 ani");
}
```

```text
Toti pot intra in echipa
Cineva are peste 13 ani
```

`some` și `every` răspund mereu `true` sau `false`, așa că intră direct într-un `if`.

## Strică-l intenționat

Folosește `some` acolo unde te gândești la `every`. `jucatori.some((jucator) => jucator.varsta >= 14)` răspunde `true`, pentru că Mihai are 14 ani. Dar asta nu înseamnă că toată echipa are 14 ani. Citește-ți rândul cu voce tare: „e **vreunul**?” e `some`, iar „sunt **toate**?” e `every`.

---

## Misiune: Cum stau rezervele?

**Ce vei vedea**: sub prima rezervă de umplut, pagina de bord spune unul dintre rândurile astea:

```text
All supplies are fine
Refill soon
Refill now!
```

Comandantul vrea un singur rând scurt despre toate rezervele, înainte să citească detaliile.

- Sub `#first-refill`, adaugă un paragraf cu id-ul `supply-status`.
- Când fiecare rezervă e la 25 sau mai mult, spune `All supplies are fine`.
- Dacă nu, când măcar o rezervă e sub 10, spune `Refill now!`.
- În orice alt caz, spune `Refill soon`.
