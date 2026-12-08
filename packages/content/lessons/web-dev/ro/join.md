Ai o cutie cu mărgele și o bucată de ață. Le înșiri pe ață una după alta și obții un colier. Dacă faci un nod mic între mărgele, și nodurile sunt în colier. `join` pune elementele unui array împreună într-un singur text, cu ce alegi tu între ele.

## Construiești un text într-o buclă

Până acum, ca să faci dintr-un array un rând, construiai textul într-o buclă:

```js
const fructe = ["mar", "para", "pruna"];

let rand = "";
for (const fruct of fructe) {
  rand = rand + `${fruct}, `;
}
console.log(rand);
```

```text
mar, para, pruna,
```

Merge, dar uită-te la sfârșit: după ultimul fruct e o virgulă. Ca s-o scoți, îți trebuie mai mult cod.

## `join`

`join` face toată bucla și pune separatorul doar **între** elemente. **Separatorul** e ce merge între ele:

```js
const fructe = ["mar", "para", "pruna"];

console.log(fructe.join(", "));
console.log(fructe.join(" and "));
console.log(fructe.join(""));
```

```text
mar, para, pruna
mar si para si pruna
marparapruna
```

Separatorul poate fi orice text: o virgulă și un spațiu, un cuvânt sau nimic. Cu un singur element, n-ai ce pune între, așa că primești elementul singur. Fără niciun element, primești un text gol.

## `join` dă un text

`join` nu schimbă array-ul. Dă înapoi o valoare nouă, un text, pe care o poți pune într-un template literal sau pe pagină:

```js
const echipa = ["Ana", "Mihai"];
console.log(`Echipa: ${echipa.join(" & ")}`);
```

```text
Echipa: Ana & Mihai
```

## Strică-l intenționat

Pune array-ul direct într-un text, fără `join`:

```js
console.log(`Echipa: ${echipa}`);
```

```text
Echipa: Ana,Mihai
```

JavaScript transformă singur array-ul într-un text, dar cu o virgulă și **fără spațiu**. La fel se întâmplă cu `join()` fără nimic între paranteze. Când cuvintele tale se lipesc, dă-i lui `join` separatorul pe care îl vrei.

---

## Misiune: Toți cei de serviciu pe un rând

**Ce vei vedea**: sub numele celor de serviciu, pagina de bord spune:

```text
On duty: Vega, Orion, Lyra, Altair, Nova, Rigel
Commander Vega is on duty, number 1 on the list.
Shift leads: Vega and Orion
6 on duty today
```

Lista celor de serviciu arată câte un nume în fiecare cutie. Echipajul o vrea și ca un singur rând de text, ca s-o citească la stație. Iar cei care conduc tura ar suna mai bine cu un „and”.

- Între lista `#on-duty` și `#duty-check`, adaugă un paragraf cu id-ul `duty-line`.
- Spune `On duty: `, apoi fiecare nume din listă, cu o virgulă și un spațiu între două nume.
- `#shift-leads` spune acum `Shift leads: `, apoi primele două nume, cu cuvântul `and` între ele și câte un spațiu de fiecare parte.
- Cu un singur nume de serviciu, îl spune doar pe acela.
