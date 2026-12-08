La o cursă, primul care trece linia ia aurul, iar al doilea ia argintul. Nu-ți trebuie toată lista de alergători ca să dai medaliile, doar primele două nume. Să iei primele elemente dintr-o listă e ceva ce faci tot timpul.

## Destructurarea unei liste

Obiectele au chei, iar listele au locuri. Așa că destructurarea unei liste folosește paranteze pătrate și ia elementele după locul lor, de la primul:

```js
const alergatori = ["Ana", "Mihai", "Ioana", "Dan"];
const [aur, argint] = alergatori;

console.log(aur);
console.log(argint);
```

```text
Ana
Mihai
```

`aur` primește primul element, iar `argint` pe al doilea. Tu alegi numele: aici spun ce înseamnă locurile, lucru pe care `alergatori[0]` și `alergatori[1]` nu-l spun. Restul listei rămâne unde e.

Elementele pot fi și obiecte. Atunci fiecare variabilă ține un obiect, iar valorile lui le citești cu un punct:

```js
const [primul] = scoruri;
console.log(primul.jucator);
```

## Strică-l intenționat

Schimbă ordinea numelor: `const [argint, aur] = alergatori;`. Nicio eroare, iar Mihai ia aurul. Locul decide, nu numele. Apoi scrie variabila direct într-un text: `` `Castigator: ${primul}` ``, cu `primul` un obiect. Pagina spune `Castigator: [object Object]`: un obiect scris ca text spune doar ce e. Scrie `primul.jucator`.

---

## Misiune: Cele mai apropiate întâi

**Ce vei vedea**: sub rândul echipajului, un rând nou:

```text
Closest starships: Aurora and Comet Runner
```

API-ul de exersat pune întâi navele cele mai apropiate de stație. Trackerul ar trebui să le numească pe cele mai apropiate două.

- Între `#crew-on-board` și lista `ships`, adaugă un paragraf cu id-ul `closest`.
- Când au ajuns navele, `loadShips` le scoate pe primele două din listă cu destructurare.
- Scrie în `#closest` `Closest starships: `, numele primei, cuvântul `and` cu câte un spațiu de fiecare parte, apoi numele celei de-a doua.
- După o eroare, `#closest` rămâne gol.

Variabilele țin nave întregi, așa că numele lor sunt la doar un punct distanță.
