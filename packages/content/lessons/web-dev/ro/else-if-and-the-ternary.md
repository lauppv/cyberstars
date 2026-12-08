La semafor sunt trei variante, nu două. Verde: treci. Galben: încetinește. Roșu: oprește. Când sunt mai mult de două răspunsuri, un `if` și un `else` nu ajung. Ai nevoie de un lanț.

## `else if`

```js
const lumina = "galben";
if (lumina === "verde") {
  console.log("Treci");
} else if (lumina === "galben") {
  console.log("Incetineste");
} else {
  console.log("Opreste");
}
```

```text
Incetineste
```

Întrebările sunt puse de sus, una după alta:

1. E verde? Nu.
2. E galben? Da: „Incetineste”. Restul e sărit.

Imediat ce un răspuns e `true`, blocul lui rulează și lanțul se termină. Dacă niciun răspuns nu e adevărat, rulează ultimul `else`. Poți avea câte `else if` ai nevoie.

## Ordinea contează

```js
const nota = 95;
if (nota >= 50) {
  console.log("Ai trecut");
} else if (nota >= 90) {
  console.log("Nota maxima");
}
```

```text
Ai trecut
```

95 e „cel puțin 90”. Dar prima întrebare, „cel puțin 50?”, a zis deja da, așa că a doua nu mai e pusă niciodată. Pune întâi întrebarea cea mai specifică.

## Strică-l intenționat

Scrie două `if`-uri separate, nu un lanț:

```js
if (lumina === "verde") {
  console.log("Treci");
}
if (lumina === "galben") {
  console.log("Incetineste");
} else {
  console.log("Opreste");
}
```

Pe verde primești „Treci” **și** „Opreste”. Al doilea `if` e o întrebare nouă, iar `else`-ul lui rulează pentru că lumina nu e galbenă. Într-un lanț rulează mereu un singur bloc.

---

## Misiune: Mesajul de la poartă

**Ce vei vedea**: sub `#boarding-now`, un paragraf spune ce ar trebui să facă pasagerii primului zbor. De exemplu:

```text
Go to gate 3
```

Pagina orarului le spune pasagerilor primului zbor ce să facă. Mesajul depinde de starea din primul rând.

- Sub `#boarding-now`, adaugă un paragraf cu id-ul `gate-message`.
- `Boarding` dă `Go to gate 3`.
- `Delayed` dă `Please wait`.
- `Cancelled` dă `Ask at the desk`.
- Orice altă stare dă `Check the board`.
