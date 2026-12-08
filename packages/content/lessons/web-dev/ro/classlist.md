Îți amintești cum ai dat rândurilor clasele `delayed` și `cancelled` de mână? De fiecare dată când se schimbă un zbor, cineva ar trebui să schimbe HTML-ul. Un script poate citi starea fiecărui rând și îi poate da singur clasa potrivită.

## `classList`

Fiecare element are un `classList`: lista lui de clase, cu metode ca s-o schimbi.

```js
const rand = document.querySelector("#joc-1");
rand.classList.add("castigator");
```

`add` îi dă elementului clasa și păstrează clasele pe care le are deja. Pagina se schimbă imediat: fiecare regulă CSS pentru `.castigator` merge acum pe el.

```js
rand.classList.remove("castigator");
```

`remove` ia clasa și lasă celelalte clase cum sunt.

```js
console.log(rand.classList.contains("castigator"));
```

```text
false
```

`contains` întreabă dacă elementul are clasa: `true` sau `false`.

## De ce nu `setAttribute("class", ...)`?

Ai putea. Dar `setAttribute("class", "castigator")` **înlocuiește** toate clasele doar cu aceea. `classList` adaugă și scoate câte o clasă, fără să le schimbe pe celelalte.

## Strică-l intenționat

Scrie clasa cu punct:

```js
rand.classList.add(".castigator");
```

Rândul primește o clasă numită `.castigator`, cu punct cu tot, și nicio regulă CSS nu se potrivește cu ea. Ca în HTML, punctul e doar pentru selectori.

---

## Misiune: Clase din stare

**Ce vei vedea**: tabelul arată la fel ca înainte. Dar acum, dacă starea unui zbor se schimbă în HTML, de exemplu SL-105 în `Delayed`, rândul lui devine singur chihlimbariu.

Scriptul îi dă fiecărui rând clasa după starea lui, așa că HTML-ul nu mai are nevoie de clase.

- Pentru fiecare rând din corpul tabelului zborurilor, scriptul adaugă clasa `delayed` când starea lui e `Delayed`.
- Adaugă clasa `cancelled` când starea e `Cancelled`.
- Un rând a cărui stare nu e niciuna dintre ele nu primește niciuna dintre clase.
