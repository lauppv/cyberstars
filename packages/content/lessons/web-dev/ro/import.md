Cărțile bibliotecii sunt pe raftul de împrumut. Acum o clasă merge să ia una: spune ce carte vrea și unde s-o găsească. Să folosești codul altui fișier merge la fel.

## `import`

Sus într-un modul, `import` ia nume de pe raftul altui fișier:

```js
import { SCOALA, saluta } from "./scoala.js";

console.log(saluta("Ana"));
```

```text
Bine ai venit la Scoala de pe Deal, Ana!
```

- Acoladele înșiră numele pe care le iei. Trebuie să fie exportate și scrise exact la fel.
- Calea de după `from` e fișierul, pornind de unde e fișierul ăsta: `./` înseamnă „în folderul meu”, iar `../` înseamnă „un folder mai sus”, ca la linkuri. Începe cu `./`, chiar și pentru un fișier de lângă el.
- `import` merge doar într-un modul, așa că pagina trebuie să încarce fișierul ăsta cu `type="module"`. Fișierul importat e și el un modul: pagina nu-l încarcă singură.

Acum `saluta` e scrisă o singură dată, în `scoala.js`, iar fiecare fișier care o importă o primește pe aceeași. Repari o greșeală în ea și e reparată peste tot.

## Strică-l intenționat

Scrie `from "scoala.js"` fără `./`. Browserul refuză: fără `./`, nu știe că numele e un fișier de pe site-ul tău. Apoi importă un nume pe care fișierul nu-l exportă: `import { secret } from "./scoala.js"`. Tot modulul se oprește, iar consola spune că `scoala.js` n-are niciun export numit `secret`.

---

## Misiune: Un singur fel de a cere

**Ce vei vedea**: trackerul merge exact ca înainte. Iar dacă `api.js` ar da alte date, trackerul ar arăta datele alea: testele îl încearcă cu propriul lor `api.js`.

Trackerul încă întreabă singur API-ul, de trei ori. Lasă-l să folosească în schimb `api.js`.

- `tracker.js` importă `SHIPS_URL`, `CREW_URL` și `getJson` din `api.js`.
- Nu mai face singur adresele.
- Încarcă navele, numărul echipajului și panoul echipajului cu `getJson`.
- Încarcă în continuare navele și echipajul în același timp.
- Fiecare eroare e spusă ca înainte.
- Formularul de raportare își trimite în continuare nava la API-ul de exersat.

Un fișier de pe site-ul tău începe cu `./` într-un `import`.
