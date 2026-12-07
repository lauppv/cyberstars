Trimiți doi prieteni la două magazine: unul după pâine, unul după suc. Îl trimiți pe al doilea abia când s-a întors primul? Nu: pleacă amândoi deodată, iar micul dejun începe când s-au întors amândoi. Dacă fiecare magazin durează zece minute, aștepți zece minute, nu douăzeci.

## Unul după altul e lent

Două `await`-uri la rând așteaptă unul după altul:

```js
const paine = await fetch("https://shop.example/bread");
const suc = await fetch("https://shop.example/juice");
```

Al doilea `fetch` pornește abia când a răspuns primul. Dacă fiecare durează o secundă, pagina așteaptă două. Dar cele două întrebări n-au nevoie una de alta: ar putea fi puse împreună.

## `Promise.all`

`Promise.all` primește un array de promise-uri și dă **un singur** promise. Promise-ul ăsta ține un array cu toate valorile lor, în aceeași ordine, când au venit toate:

```js
const raspunsuri = await Promise.all([
  fetch("https://shop.example/bread"),
  fetch("https://shop.example/juice"),
]);
const paine = await raspunsuri[0].json();
const suc = await raspunsuri[1].json();
```

Ambele apeluri `fetch` pornesc deodată, pentru că sunt scrise amândouă în array înainte să se aștepte ceva cu `await`. O secundă mai târziu, au venit ambele răspunsuri. `raspunsuri[0]` e răspunsul pentru pâine, iar `raspunsuri[1]` cel pentru suc, oricare ar fi venit primul.

Dacă unul dintre ele dă greș, promise-ul lui `Promise.all` dă și el greș: micul dejun are nevoie de amândouă.

## Strică-l intenționat

Schimbă între ele locurile lui `raspunsuri[0]` și `raspunsuri[1]`. Nimic nu te avertizează: pâinea se numește acum suc. Ordinea array-ului pe care l-ai dat e ordinea pe care o primești înapoi. Apoi pune `await` înaintea fiecărui `fetch` din array: `[await fetch(...), await fetch(...)]`. Fiecare `await` așteaptă chiar acolo, așa că a doua întrebare pornește iar târziu, iar `Promise.all` primește două răspunsuri care au venit deja.

---

## Misiune: Și echipajul

**Ce vei vedea**: sub rândul de încărcare apare un rând nou, imediat ce au venit răspunsurile:

```text
6 crew members on the station
```

Cardurile navelor și rândul lor apar ca înainte.

API-ul de exersat știe și echipajul stației, la `https://cyberstars.app/api/practice/crew`. Trackerul ar trebui să spună câți oameni sunt la bord, fără să se încarce mai încet.

- Între `#tracker-status` și lista `ships`, adaugă un paragraf cu id-ul `crew-on-board`.
- `loadShips` cere navele și echipajul în același timp.
- Merge mai departe când au răspuns amândouă.
- Scrie în `#crew-on-board` câți membri ai echipajului a trimis API-ul, apoi ` crew members on the station`.
