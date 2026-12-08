Strângi abțibilduri cu fotbaliști. Primești un teanc în fiecare săptămână, cu multe pe care le ai deja. În albumul tău, fiecare jucător intră o singură dată: un al doilea abțibild cu același jucător nu face albumul mai mare. Ca să știi câți jucători diferiți ai, numeri albumul, nu teancul. JavaScript are o colecție care merge ca albumul: un `Set`.

## `new Set()`

Un **Set** ține valori, fiecare o singură dată. Faci unul gol cu `new Set()` și pui valori în el cu `add`:

```js
const album = new Set();

album.add("Ana");
album.add("Mihai");
album.add("Ana");

console.log(album.size);
```

```text
2
```

Al doilea „Ana” n-a schimbat nimic: era deja în set. `size` e câte valori diferite ține.

## Ce știe un Set

- `has(valoare)` răspunde `true` sau `false`: e în set?
- `delete(valoare)` o scoate.
- Un `for...of` trece prin valorile lui, în ordinea în care au fost adăugate prima dată.

```js
for (const nume of album) {
  console.log(nume);
}
```

```text
Ana
Mihai
```

## De la un set la un rând

Un Set n-are `join`. Ca să faci un rând din el, treci prin el și pune fiecare valoare într-un array cu `push`:

```js
const nume = [];
for (const jucator of album) {
  nume.push(jucator);
}
console.log(nume.join(" & "));
```

```text
Ana & Mihai
```

## Scoți dublurile dintr-un array

Dă-i lui `new Set()` un array și primești valorile lui, fiecare o singură dată:

```js
const vizite = ["acasa", "echipaj", "acasa", "wiki", "echipaj"];
const pagini = new Set(vizite);
console.log(pagini.size);
```

```text
3
```

Cinci vizite, dar doar trei pagini diferite.

## Strică-l intenționat

Cere-i unui set `length`-ul, ca la un array: `album.length` e `undefined`. Un Set are `size`, ca un Map. Apoi pune setul într-un text: `` `${album}` `` dă `[object Set]`. Treci întâi prin el, apoi unește.

---

## Misiune: Teme încercate

**Ce vei vedea**: deschide pagina și dă click pe Dark, Dark, Light, Dark. Sub alegeri, pagina spune:

```text
Themes tried: 2 (dark, light)
```

Pe lângă numărători, echipajul vrea un răspuns mai scurt: câte teme **diferite** încearcă fiecare vizitator.

- Sub `#picks`, adaugă un paragraf cu id-ul `tried`.
- Spune `Themes tried: 0` când se deschide pagina.
- Obiectul `settings` păstrează fiecare temă aleasă în timpul vizitei într-un Set, fiecare o singură dată.
- După fiecare alegere, `#tried` spune `Themes tried: `, apoi câte teme diferite au fost alese.
- Apoi, între paranteze, le enumeră pe fiecare o singură dată, în ordinea în care au fost alese prima dată, cu o virgulă și un spațiu între ele.
