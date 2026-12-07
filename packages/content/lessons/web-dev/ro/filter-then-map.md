Când sortezi rufele, întâi scoți din coș hainele albe, apoi le împăturești pe fiecare. Doi pași, unul după altul, iar fiecare pas lucrează cu ce a lăsat pasul dinainte. Și metodele array-urilor pot veni la fel una după alta.

## Doi pași, două array-uri

Știi `filter`: păstrează elementele pentru care întrebarea lui răspunde `true`. Și `map`: schimbă fiecare element. Iată rezultatele unei clase la un test, ca obiecte:

```js
const rezultate = [
  { nume: "Ana", puncte: 92 },
  { nume: "Mihai", puncte: 48 },
  { nume: "Ioana", puncte: 75 },
];

const promovati = rezultate.filter((rezultat) => rezultat.puncte >= 50);
const nume = promovati.map((rezultat) => rezultat.nume);
console.log(nume);
```

```text
["Ana", "Ioana"]
```

`filter` păstrează cele două rezultate de 50 de puncte sau mai mult. Apoi `map` îl transformă pe fiecare doar în nume.

## Unul după altul, pe un singur rând

`filter` dă înapoi un array, iar un array are `map`. Așa că poți scrie a doua metodă chiar după prima, cu un punct:

```js
const nume = rezultate.filter((rezultat) => rezultat.puncte >= 50).map((rezultat) => rezultat.nume);
console.log(nume);
```

```text
["Ana", "Ioana"]
```

Citește-l de la stânga la dreapta: ia rezultatele, păstrează-le pe cele cu 50 de puncte sau mai mult, apoi ia-le numele. Fiecare metodă lucrează cu ce i-a dat cea dinaintea ei. Poți adăuga și o a treia: `.join(", ")` face din nume un singur rând.

Când rândul se lungește, pune fiecare metodă pe propriul rând, începând cu punctul ei:

```js
const rand = rezultate
  .filter((rezultat) => rezultat.puncte >= 50)
  .map((rezultat) => rezultat.nume)
  .join(", ");
```

## Ordinea contează

Schimbă ordinea celor două metode:

```js
const nume = rezultate.map((rezultat) => rezultat.nume).filter((rezultat) => rezultat.puncte >= 50);
console.log(nume);
```

```text
[]
```

`map` rulează primul, așa că `filter` primește doar nume: `"Ana"`, `"Mihai"`, `"Ioana"`. Un nume n-are `puncte`, așa că `rezultat.puncte` e `undefined`, întrebarea nu e niciodată adevărată și nu se păstrează nimic. Nicio eroare nu te anunță: array-ul e doar gol. Păstrează informația de care încă ai nevoie până la pasul care are nevoie de ea.

## Strică-l intenționat

Citește punctele de pe pagină fără `Number`. `"48" >= 50` tot merge, pentru că, atunci când compari un text cu un număr, textul e transformat în număr. Dar compară două texte, `"9" >= "50"`, și e `true`: textele se compară literă cu literă, iar „9” vine după „5”. Transformă ce citești de pe o pagină într-un număr cu `Number` înainte să-l compari.

---

## Misiune: Ce se termină

**Ce vei vedea**: după dorințe, o parte ca „Supplies”, cu un tabel, apoi rândul ăsta:

```text
Running low: Oxygen, Fuel
```

Când nicio rezervă nu e pe terminate, spune:

```text
Running low: nothing
```

Echipajul verifică rezervele în fiecare dimineață. Pagina de bord ar trebui să le numească pe cele care se termină. Iată rezervele de azi, cu cât de plină e fiecare:

```text
Water      72
Oxygen     18
Food       55
Fuel       22
Filters    90
Medicine   40
```

- După dorințe, adaugă o parte nouă, cu un titlu.
- În ea, adaugă un tabel cu id-ul `supplies`, cu câte un rând pentru fiecare rezervă de mai sus, în ordinea asta.
- Fiecare rând are o celulă cu clasa `item` pentru numele rezervei și una cu clasa `level` pentru cât e de plină, ca număr de la 0 la 100.
- După tabel, adaugă un paragraf cu id-ul `low-supplies`.
- Scriptul face un array cu rezervele din rândurile tabelului: fiecare e un obiect cu numele și nivelul ei, ca număr.
- `#low-supplies` spune `Running low: `, apoi numele rezervelor sub 25, în ordinea din tabel, cu o virgulă și un spațiu între ele.
- Când nu e niciuna, spune `Running low: nothing`.
