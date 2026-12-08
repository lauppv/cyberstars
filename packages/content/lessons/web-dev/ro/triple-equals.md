„Te cheamă Ana?” Nu răspunzi „puțin”. Ori te cheamă, ori nu. Să verifici dacă două lucruri sunt **la fel** e una dintre cele mai dese întrebări pe care le pune un program.

## `===`: la fel

```js
console.log(3 === 3);
console.log("Ana" === "Ana");
console.log("Ana" === "ana");
```

```text
true
true
false
```

Trei semne egal întreabă „sunt astea exact la fel?”. Stringurile trebuie să se potrivească literă cu literă, cu aceleași majuscule.

Opusul e `!==`: „sunt astea diferite?”.

```js
console.log("Ana" !== "Mihai");
```

```text
true
```

## `=` nu e `===`

Un singur `=` nu întreabă nimic. **Pune** o valoare într-un nume. `scor = 3` schimbă `scor`. `scor === 3` întreabă dacă e 3. Oamenii le încurcă des.

## `==`: aproape la fel

Mai există și `==`, cu două semne. Încearcă întâi să facă ambele părți de același fel:

```js
console.log(5 == "5");
console.log(5 === "5");
```

```text
true
false
```

`==` transformă stringul `"5"` în număr înainte să compare, așa că spune „da”. `===` vede un număr și un string și spune „nu”. Sună util, dar `==` are reguli ciudate: de exemplu, `0 == ""` e `true`. Folosește mereu `===`. Dacă ambele părți ar trebui să fie de același fel, fă-le tu de același fel, cu `Number()`.

## Strică-l intenționat

Compară text de pe pagină, cu o literă mare diferită:

```js
console.log(stare === "on time");
```

Pagina spune `On time`, așa că e `false`. `===` e exact, deci verifică ce spune de fapt pagina.

---

## Misiune: Îmbarcare?

**Ce vei vedea**: când se deschide `schedule.html`, consola arată:

```text
First flight boarding: true
```

Scriptul orarului verifică dacă primul zbor de pe tablă e la îmbarcare.

- Consola arată `First flight boarding: `, apoi `true` sau `false`.
- Răspunsul vine din starea din primul rând al tabelului zborurilor.
- Scriptul compară starea aceea cu `Boarding`, folosind `===`.
