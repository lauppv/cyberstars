Întreabă un prieten „cât fac 7 ori 8?” și îți răspunde „56”. Nu scrie răspunsul pe perete. Ți-l dă înapoi ție, iar tu faci ce vrei cu el. Și o funcție poate da înapoi un răspuns, cu `return`.

## `return`

```js
function dublu(numar) {
  return numar * 2;
}

const rezultat = dublu(21);
console.log(rezultat);
```

```text
42
```

`return` termină funcția și dă o valoare înapoi, în locul unde ai apelat-o. `dublu(21)` **devine** 42, ca și cum ai fi scris 42 acolo. Îl poți păstra sub un nume, scrie în consolă sau folosi într-un calcul:

```js
console.log(dublu(5) + 1);
```

```text
11
```

## Funcția se oprește la `return`

```js
function dublu(numar) {
  return numar * 2;
  console.log("Gata");
}
```

`"Gata"` nu apare niciodată. `return` iese imediat din funcție, așa că rândurile de după el nu rulează niciodată.

## Strică-l intenționat

Uită `return`:

```js
function dublu(numar) {
  numar * 2;
}
console.log(dublu(21));
```

```text
undefined
```

Funcția calculează 42... și îl păstrează pentru ea. Fără `return`, o funcție dă înapoi `undefined`: „nimic”. Dacă răspunsul unei funcții e `undefined`, caută un `return` lipsă.

---

## Misiune: Zile de oxigen pe pagină

**Ce vei vedea**: pagina arată rândul ăsta sub rândul cu oxigenul:

```text
Oxygen for 5 full days
```

Pagina calculează deja câte ore ține oxigenul. Acum spune și câte zile întregi înseamnă asta, cu o funcție care transformă orele în zile.

- O funcție, cu un nume ales de tine, primește un număr de ore.
- Dă înapoi câte zile întregi de 24 de ore fac ele.
- Sub `#oxygen`, un paragraf cu id-ul `oxygen-days` spune `Oxygen for `, apoi zilele pe care le dă funcția ta pentru orele de oxigen, apoi ` full days`.
- Orele vin din numerele de pe pagină.
