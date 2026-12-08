Comentariile le știi deja din HTML și CSS: notițe pentru oameni, pe care browserul le sare. Le are și JavaScript, în două forme.

## `//` pentru un rând

Tot ce vine după `//`, până la capătul rândului, e un comentariu:

```js
// Saluta cand se deschide pagina
console.log("Clubul de jocuri s-a incarcat");

console.log(12); // cati membri sunt
```

Consola arată `Clubul de jocuri s-a incarcat` și `12`. Notițele le sare.

## `/* */` pentru mai multe rânduri

Pentru o notiță mai lungă, începi cu `/*` și termini cu `*/`, ca în CSS:

```js
/*
  Scriptul clubului de jocuri.
  Scris de Ana, in martie.
*/
console.log("Clubul de jocuri s-a incarcat");
```

## Cum oprești un rând

Ca în HTML, un comentariu poate opri un rând fără să-l ștergi. Pune `//` în fața lui:

```js
// alert("Bine ai venit in club!");
console.log("Clubul de jocuri s-a incarcat");
```

Fereastra cu mesajul nu mai apare, dar rândul e tot acolo, gata să revină. Șterge `//` și rulează din nou. E foarte util cât timp încerci lucruri.

## Strică-l intenționat

Oprește partea greșită sau prea mult:

```js
/*
alert("Bine ai venit in club!");
console.log("Clubul de jocuri s-a incarcat");
```

Fără `*/` de închidere, tot ce vine după `/*` e comentariu, până la capătul fișierului, și nu rulează nimic. Consola poate arăta chiar un `SyntaxError`. Fiecare `/*` are nevoie de `*/`-ul lui.

---

## Misiune: Gata cu ferestrele

**Ce vei vedea**: când se deschide `crew.html`, nu apare nicio fereastră. Consola arată tot `Crew directory loaded`, `4` și rândurile verificării sistemelor.

Echipajul s-a săturat să apese OK de fiecare dată când se deschide lista. Oprește fereastra cu mesajul, dar păstreaz-o în `crew.js`, în caz că o vrei înapoi.

- Nu se mai deschide nicio fereastră.
- `crew.js` scrie tot `Crew directory loaded` în consolă.
