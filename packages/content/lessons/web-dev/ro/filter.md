Un filtru de cafea lasă apa să treacă și ține praful de cafea. Filtrul unei aplicații de email arată doar mesajele pe care nu le-ai citit. Să alegi elementele dintr-o listă care trec un test e atât de obișnuit încât array-urile au o metodă pentru asta.

## `filter`

```js
function esteMare(scor) {
  return scor >= 9;
}

const scoruri = [12, 4, 9, 15, 3];
const mari = scoruri.filter(esteMare);
console.log(mari);
```

```text
[12, 9, 15]
```

Întrebarea e o funcție pe care o scrii tu. `esteMare` primește un scor și dă înapoi dacă e cel puțin 9. I-o dai lui `filter` fără paranteze, cum îi dai o funcție unui buton. `filter` o apelează o dată pentru fiecare element. Fiecare element care primește `true` intră într-un array **nou**. Celelalte rămân pe dinafară.

Primul array, `scoruri`, nu se schimbă: `filter` face o listă nouă.

## Pe obiecte

E și mai util pe o listă de obiecte:

```js
const jucatori = [
  { nume: "Ana", echipa: "rosu" },
  { nume: "Mihai", echipa: "albastru" },
  { nume: "Ioana", echipa: "rosu" },
];
function esteRosu(jucator) {
  return jucator.echipa === "rosu";
}
const rosii = jucatori.filter(esteRosu);
console.log(rosii.length);
```

```text
2
```

## Strică-l intenționat

Uită comparația:

```js
function esteRosu(jucator) {
  return jucator.echipa;
}
```

Fiecare jucător e păstrat. `jucator.echipa` e un cuvânt ca `"rosu"` sau `"albastru"`, niciodată `false`, așa că fiecare element trece. Întrebarea trebuie să răspundă `true` sau `false`, deci compară cu `===`.

---

## Misiune: La timp

**Ce vei vedea**: sub `#active-count`, un paragraf spune:

```text
On time: SL-102. SL-105.
```

Orarul înșiră zborurile care sunt la timp.

- Adaugă un paragraf cu id-ul `on-time`.
- Cu `filter`, scriptul alege zborurile din `flights` a căror stare e `On time`.
- Paragraful spune `On time: `, apoi codul fiecărui zbor ales, în ordinea de pe tablă.
- După fiecare cod vine un punct și un spațiu.
