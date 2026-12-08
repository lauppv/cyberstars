La poștă, nu ți se deschide coletul la ghișeu ca să se scoată lucrurile unul câte unul în fața ta. Coletul ajunge deja sortat: scrisorile într-o cutie, coletele în alta. O funcție poate sorta ce primește chiar în clipa în care ajunge.

## Despachetezi în paranteze

`showShip` primește o navă, apoi o despachetează pe primul ei rând. O poți despacheta chiar acolo unde o primește funcția, în parametrul ei:

```js
function saluta({ nume, varsta }) {
  console.log(`${nume} are ${varsta} de ani`);
}

saluta({ nume: "Ana", varsta: 13, oras: "Cluj" });
```

```text
Ana are 13 de ani
```

Funcția primește tot un singur obiect, dar parametrul ei scoate din el pe loc `nume` și `varsta`. Merge la fel într-o funcție săgeată: `({ nume, varsta }) => ...`. Cine citește primul rând știe exact ce valori folosește funcția.

## Un nume nou pentru o valoare

Uneori, cheia e un nume prost pentru o variabilă. `class`-ul navelor e un cuvânt pe care JavaScript îl păstrează pentru el, așa că `{ class }` e refuzat. Scrie după cheie două puncte și un nume ales de tine:

```js
function descrie({ name, class: tip }) {
  console.log(`${name} e de tipul ${tip}`);
}
```

`class: tip` se citește „ia `class` și numește-l `tip`”. E invers față de `cheie: valoare` dintr-un obiect: aici, cheia e în stânga, iar numele **tău** e în dreapta.

## Strică-l intenționat

Scrie `{ name, tip }` fără două puncte. O navă n-are cheia `tip`, așa că `tip` e `undefined`, iar fiecare card își pierde clasa. Apoi scrie `{ tip: class }`, invers. Browserul refuză scriptul, pentru că citește `class` ca numele nou.

---

## Misiune: Un titlu pe fiecare card

**Ce vei vedea**: ține mouse-ul pe cardul Aurora și o căsuță mică spune:

```text
Aurora: 4 crew, Docked
```

Când mouse-ul stă pe un card de navă, o căsuță mică ar trebui să spună totul despre ea pe un rând.

- `showShip` scoate din parametrul ei `name`, `class`, `status` și `crew` ale navei.
- Clasa primește un nume ales de tine.
- Fiecare card (`li.ship`) primește un `title`: numele, două puncte și un spațiu, echipajul, un spațiu, cuvântul `crew`, o virgulă și un spațiu, apoi statusul.
- Cardul își arată în continuare numele, clasa, statusul și echipajul ca înainte.

Căsuța pe care o arată mouse-ul peste un element e atributul lui `title`.
