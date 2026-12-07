10 prieteni merg la film, iar într-o mașină încap 4. Câte mașini trebuie? 10 ÷ 4 face 2,5, dar nimeni nu conduce o jumătate de mașină: îți trebuie 3. Și câte mașini sunt pline de tot? 2. Viața reală are adesea nevoie de un număr întreg, rotunjit în direcția bună.

## Trei feluri de a rotunji

JavaScript are o cutie cu unelte numită `Math`, cu trei unelte pentru rotunjit numere:

```js
console.log(Math.round(2.5));
console.log(Math.floor(2.5));
console.log(Math.ceil(2.5));
```

```text
3
2
3
```

- `Math.round` merge la cel mai **apropiat** număr întreg: 2,4 devine 2, iar 2,5 devine 3;
- `Math.floor` merge mereu **în jos**: 2,9 devine 2. Gândește-te la podea (floor), sub tine;
- `Math.ceil` merge mereu **în sus**: 2,1 devine 3. Gândește-te la tavan (ceiling), deasupra ta.

În cod, zecimalele se scriu cu punct, nu cu virgulă: `2.5`, nu 2,5.

## Care dintre ele?

Întreabă-te ce înseamnă numărul:

```js
const prieteni = 10;
const locuriPeMasina = 4;
console.log(Math.ceil(prieteni / locuriPeMasina));   // masini necesare
console.log(Math.floor(prieteni / locuriPeMasina));  // masini pline de tot
```

```text
3
2
```

Mașinile **necesare** se rotunjesc în sus: chiar și un singur prieten rămas are nevoie de o mașină. Mașinile **pline** se rotunjesc în jos: o mașină cu 2 oameni nu e plină.

## Strică-l intenționat

Folosește `Math.round` pentru mașini:

```js
console.log(Math.round(9 / 4));
```

```text
2
```

9 ÷ 4 face 2,25. Cel mai apropiat număr întreg e 2, iar un prieten rămâne pe stradă. Când rotunjești în direcția greșită, obții un număr care arată bine, dar e greșit.

---

## Misiune: Zile de oxigen

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Full days of oxygen: 5
Tanks for 31 days: 38
```

Oxigenul tău ține 140 de ore. Echipajul vrea să știe câte zile înseamnă asta și câte butelii să comande pentru o călătorie de 31 de zile.

- Consola arată `Full days of oxygen: 5`: doar zilele pe care oxigenul le acoperă de tot.
- Consola arată `Tanks for 31 days: 38`: destule butelii de câte 20 de ore pentru 31 de zile de câte 24 de ore.
- Numărul de butelii nu lasă niciodată echipajul fără oxigen.
