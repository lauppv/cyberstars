Aranjează cărțile de pe raft după culoare și ordinea veche, după scriitor, a dispărut. Dacă le voiai pe amândouă, trebuia să-ți notezi întâi ordinea veche. `sort` e ca mutatul cărților pe raft: schimbă array-ul însuși.

## `sort` schimbă array-ul

```js
function celMaiTanarPrimul(a, b) {
  return a - b;
}

const varste = [13, 9, 15];
const sortate = varste.sort(celMaiTanarPrimul);
console.log(sortate);
console.log(varste);
```

```text
[9, 13, 15]
[9, 13, 15]
```

Amândouă sunt sortate! Spre deosebire de `filter`, `sort` nu face un array nou. Schimbă ordinea array-ului pe care îl apelezi și dă înapoi același array. `sortate` și `varste` sunt două nume pentru aceeași listă.

E o capcană când altă parte a scriptului are încă nevoie de ordinea de la început: zborurile în ordinea de pe tablă sau jucătorii în ordinea în care au venit.

## Sortează o copie

Ca să păstrezi ordinea de la început, sortează o **copie**. `slice()`, fără nimic între paranteze, face o copie a unui array:

```js
const sortate = varste.slice().sort(celMaiTanarPrimul);
console.log(sortate);
console.log(varste);
```

```text
[9, 13, 15]
[13, 9, 15]
```

`varste.slice()` e un array nou, cu aceleași elemente. Dacă îl sortezi, `varste` nu se schimbă.

## Strică-l intenționat

Fă o „copie” dându-i array-ului un al doilea nume:

```js
const copie = varste;
copie.sort(celMaiTanarPrimul);
console.log(varste);
```

```text
[9, 13, 15]
```

E tot sortat. `const copie = varste` nu copiază nimic. E un al doilea nume pentru aceeași listă, ca două etichete pe același borcan. Doar `slice()` face o copie adevărată.

---

## Misiune: Păstrează ordinea tablei

**Ce vei vedea**: când se deschide `schedule.html`, `#last-departure` spune tot `Last departure: SL-104 at 11:00`, iar consola arată:

```text
First on the board: SL-101
Earliest: SL-103
```

Scriptul tău a sortat `flights` ca să găsească ultima plecare și a pierdut ordinea tablei. Restul scriptului are nevoie de amândouă.

- `flights` păstrează ordinea tablei.
- Sortarea se face pe o copie.
- Consola arată `First on the board: `, apoi codul primului element din `flights`.
- Consola arată `Earliest: `, apoi codul primului element din copia sortată.
- `#last-departure` rămâne cum era.
