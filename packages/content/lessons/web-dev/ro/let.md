Bateria telefonului tău nu stă la 80% toată ziua. Scade când folosești telefonul și crește când îl încarci. Unele valori sunt așa: se schimbă cât timp rulează programul. Pentru ele, `const` nu merge.

## `let`

```js
let scor = 0;
console.log("Scor:", scor);

scor = 10;
console.log("Scor:", scor);
```

```text
Scor: 0
Scor: 10
```

`let` face un nume a cărui valoare **se poate** schimba. Scrii `let` o singură dată, când faci numele. După aceea folosești doar numele ca să-i dai o valoare nouă: `scor = 10`, fără `let`.

## O valoare nouă din cea veche

De cele mai multe ori, valoarea nouă vine din cea veche:

```js
let scor = 10;
scor = scor + 5;
console.log("Scor:", scor);
```

```text
Scor: 15
```

Citește al doilea rând de la dreapta la stânga. Ia ce e în `scor` (10), adună 5 și pune rezultatul înapoi în `scor`. Acum are 15.

## `let` sau `const`?

Întreabă-te: se schimbă valoarea asta cât timp rulează scriptul?

- Nu: `const`. Minutele dintr-o orbită, numele unui club.
- Da: `let`. Un scor, un număr de oameni, nivelul bateriei.

Dacă nu ești sigur, începe cu `const`. Dacă mai târziu trebuie s-o schimbi, îți spune consola și o faci `let`.

În cod mai vechi poți vedea și `var`. E un mod vechi de a scrie `let` și te poate surprinde. Nu-l folosi.

## Strică-l intenționat

Scrie `let` de două ori pentru același nume:

```js
let scor = 0;
let scor = 10;
```

Primești un `SyntaxError`, pentru că numele există deja. Doar prima dată primește `let`.

---

## Misiune: Acostează o navă

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Crew on board: 4
Crew on board: 6
```

O navă de aprovizionare ajunge la stație și urcă la bord doi membri noi ai echipajului.

- Consola arată `Crew on board: 4`, apoi `Crew on board: 6`.
- Numărul membrilor echipajului e păstrat sub un singur nume.
- Scriptul adună 2 la valoarea pe care numele o are deja. Nu scrie 6.
- Consola nu arată nicio eroare.
