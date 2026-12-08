Când îți golești ghiozdanul, scoți fiecare lucru și îl pui unde îl vei folosi: penarul pe bancă, cartea lângă el. Nu bagi mâna în ghiozdan pentru fiecare creion în parte. JavaScript poate despacheta un obiect la fel.

## Bagi mâna iar și iar

Cardurile trackerului citesc fiecare valoare prin obiect: `ship.name`, `ship.status`, `ship.crew`. De fiecare dată, din nou `ship.`. Cu mai multe valori, sunt o mulțime de `ship.` și rânduri lungi.

## Destructurarea unui obiect

**Destructurarea** scoate valori dintr-un obiect în variabile cu același nume, pe un singur rând:

```js
const elev = { nume: "Ana", varsta: 13, oras: "Cluj" };
const { nume, varsta } = elev;

console.log(nume);
console.log(varsta);
```

```text
Ana
13
```

Acoladele din stânga nu sunt un obiect. Ele spun „scoate cheile astea din `elev`”. `nume` primește `elev.nume`, iar `varsta` primește `elev.varsta`. `oras` rămâne în obiect, pentru că nu l-ai cerut. Ordinea din acolade nu contează, doar numele: trebuie să fie cheile obiectului.

## Strică-l intenționat

Cere o cheie pe care obiectul n-o are: `const { nume, judet } = elev;`. Nicio eroare: `judet` e doar `undefined`, cum ar fi și `elev.judet`. O greșeală de tipar într-o cheie îți dă un `undefined` undeva pe pagină, așa că citește cheile cu atenție. Apoi încearcă `const { class } = ship;` cu cheia `class` a navelor. Browserul refuză tot scriptul: `class` e un cuvânt pe care JavaScript îl păstrează pentru el. Vei vedea cum îl iei într-o lecție de mai târziu.

---

## Misiune: Oameni la bord

**Ce vei vedea**: sub statusul fiecărui card, un rând ca `Crew: 4`. Aurora spune `Crew: 4`, Comet Runner spune `Crew: 6` și tot așa.

API-ul de exersat spune și câți oameni sunt pe fiecare navă, ca `crew`. Cardurile ar trebui să arate asta.

- Cardul din șablon mai primește un rând, cu clasa `ship-crew`, după status.
- `showShip` scoate din navă `name`, `status` și `crew` cu destructurare.
- Scrie `Crew: `, apoi numărul echipajului, în `.ship-crew`.
- Numele, clasa și statusul apar în continuare ca înainte.

Numele din acolade sunt cheile obiectului, așa că sunt scrise exact ca ele.
