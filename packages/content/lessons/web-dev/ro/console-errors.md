Când un joc se blochează, uneori arată un mesaj: „Error 404” sau „Out of memory”. E enervant, dar util: îi spune celui care îl repară unde să caute. JavaScript face la fel. Când un rând merge prost, scrie o **eroare** în consolă, cu roșu.

## Cum citești o eroare

Să zicem că un script are rândul ăsta:

```js
consol.log("Membri: 12");
```

Consola arată ceva de genul:

```text
ReferenceError: consol is not defined   jocuri.js:1
```

Sunt trei lucruri de citit:

- **tipul** erorii: `ReferenceError` înseamnă „nu cunosc numele ăsta”. JavaScript nu cunoaște cuvântul `consol`;
- **mesajul**: `consol is not defined`, cuvântul care l-a oprit;
- **unde**: `jocuri.js:1` înseamnă fișierul `jocuri.js`, rândul 1.

Așa că mergi la rândul 1 din `jocuri.js`, cauți `consol` și îl schimbi în `console`.

## Scriptul se oprește acolo

Când un rând are o eroare, scriptul se **oprește** la rândul acela. Niciun rând de după el nu mai rulează. Așa că o singură greșeală aproape de început poate face un script întreg să pară mort. Repară mai întâi prima eroare, apoi uită-te din nou: adesea abia atunci apare următoarea.

## Două tipuri pe care le vei vedea des

- `ReferenceError: ... is not defined`: un nume scris greșit sau o literă mare care nu-și are locul acolo. Verifică cum l-ai scris.
- `SyntaxError`: browserul nici măcar nu poate citi rândul. Adesea lipsește o ghilimea sau o paranteză. La un `SyntaxError`, **niciun** rând din fișier nu rulează, nici măcar cele de deasupra.

## Strică-l intenționat

Scrie un rând fără ghilimeaua de închidere:

```js
console.log("Membri: 12);
```

Consola arată un `SyntaxError` și nu apare nimic din fișierul acela. Pune ghilimeaua la loc și totul rulează din nou.

---

## Misiune: Verificarea sistemelor

**Ce vei vedea**: după ce repari `check.js`, consola arată rândurile lui, iar ultimul e:

```text
All systems go
```

Site-ul tău are un fișier nou, `check.js`: verificarea sistemelor stației. Cineva l-a scris prea repede și are trei greșeli.

- `crew.html` încarcă și `check.js`, cu propriul tag `<script>`, înaintea celui pentru `crew.js`.
- Consola arată `All systems go`.
- Consola nu arată nicio eroare.

Repară primul rând roșu, apoi uită-te din nou. Următorul poate apărea abia după aceea.
