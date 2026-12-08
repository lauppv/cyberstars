La votul din școală pentru excursia clasei, profesoara scrie pe tablă fiecare loc prima dată când îl spune cineva și adaugă o liniuță de fiecare dată când apare din nou: „zoo: 3, muzeu: 1, plajă: 5”. O listă de nume, fiecare cu numărătoarea lui, în ordinea în care au venit. JavaScript are o colecție făcută pentru perechi ca astea: un `Map`.

## `new Map()`

Un **Map** ține perechi: o cheie și valoarea ei, ca un obiect. Faci unul gol cu `new Map()`, apoi adaugi perechi cu `set` și le citești cu `get`:

```js
const voturi = new Map();

voturi.set("zoo", 1);
voturi.set("plaja", 2);
console.log(voturi.get("plaja"));
console.log(voturi.get("muzeu"));
```

```text
2
undefined
```

`get` dă `undefined` pentru o cheie pe care map-ul n-o are. `set` pe o cheie care e deja acolo îi înlocuiește valoarea.

## Ce știe un Map

- `has(cheie)` răspunde `true` sau `false`: e cheia asta în map?
- `size` e câte perechi ține: `voturi.size` e 2.
- `delete(cheie)` scoate o pereche.

## Numeri cu un Map

O numărătoare care pornește de la 0 pentru o cheie nemaivăzută se potrivește bine cu `??`:

```js
const voturi = new Map();
for (const loc of ["zoo", "plaja", "zoo", "zoo"]) {
  voturi.set(loc, (voturi.get(loc) ?? 0) + 1);
}
console.log(voturi.get("zoo"));
```

```text
3
```

Primul „zoo” n-are încă numărătoare, așa că `get` dă `undefined`, `??` îl transformă în 0, iar map-ul primește 1.

## Treci prin el

Un `for...of` trece prin perechile unui map, în ordinea în care au fost adăugate prima dată. Fiecare pereche e un array de două, ca o intrare din `Object.entries`:

```js
for (const pereche of voturi) {
  console.log(`${pereche[0]}: ${pereche[1]}`);
}
```

```text
zoo: 3
plaja: 1
```

## Map sau obiect?

Și un obiect merge pentru perechi, dar un Map e făcut pentru ele. Își știe `size`-ul, păstrează ordinea în care ai adăugat cheile, iar cheile lui pot fi orice, un număr sau chiar un element al paginii, nu doar texte. Folosește un Map pentru o colecție care crește cât rulează pagina, și un obiect pentru un lucru cu proprietăți fixe, ca un jucător cu un nume și un scor.

## Strică-l intenționat

Folosește paranteze pătrate pe un map: `voturi["zoo"] = 1`. Nicio eroare, dar nu e o pereche a map-ului: e o proprietate adăugată obiectului map. `voturi.get("zoo")` dă `undefined`, iar `for...of` n-o vede. Cu un Map, folosește `set` și `get`.

---

## Misiune: Ce aleg vizitatorii

**Ce vei vedea**: deschide pagina și dă click pe Light, Dark, apoi din nou pe Light. Sub butonul de resetare, pagina spune:

```text
Picked: light 2, dark 1
```

Echipajul vrea să știe ce teme încearcă oamenii înainte să se hotărască. În timpul unei vizite, pagina de setări ar trebui să numere fiecare temă aleasă.

- Sub `#reset-settings`, adaugă un paragraf cu id-ul `picks`.
- Spune `Picked: nothing yet` când se deschide pagina.
- Obiectul `settings` numără, într-un Map, de câte ori e aleasă fiecare temă în timpul vizitei, de la butonul ei sau aducând setări.
- După fiecare alegere, `#picks` spune `Picked: `, apoi fiecare temă aleasă până acum cu numărătoarea ei.
- Temele sunt în ordinea în care au fost alese prima dată, cu o virgulă și un spațiu între ele.

O temă aleasă pentru prima dată n-are încă numărătoare: `??` îi dă 0.
