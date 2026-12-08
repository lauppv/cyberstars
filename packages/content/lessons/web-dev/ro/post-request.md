Până acum, trackerul doar a întrebat: „ce nave sunt?” E ca atunci când citești avizierul de la școală. Dar uneori vrei să pui tu un bilet pe avizier: „Mi-am pierdut geaca albastră.” Să trimiți ceva unui calculator de departe e cealaltă jumătate a lui `fetch`.

## Ceri și trimiți

Fiecare cerere are o **metodă**: un cuvânt care spune ce vrea.

- `GET`: dă-mi ce ai. `fetch` face asta când îi dai doar o adresă.
- `POST`: uite ceva nou, păstrează-l.

Ca să trimită, `fetch` primește o a doua valoare după adresă: un obiect cu metoda și cu ce se trimite.

```js
const raspuns = await fetch("https://school.example/lost", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ obiect: "geaca", culoare: "albastra" }),
});
```

- `method: "POST"` spune că trimiți.
- `body` e ce trimiți. Călătorește ca text, așa că `JSON.stringify` îți transformă întâi obiectul în JSON.
- `headers` sunt notițe pe plic. `Content-Type` spune ce fel de text e corpul, ca celălalt calculator să-l citească drept JSON.

## Răspunsul la un POST

Un API bun răspunde și la un POST: de obicei cu statusul `201` (creat) și cu noua înregistrare așa cum a păstrat-o, cu un id dat de el. Așa că citești răspunsul ca înainte, cu `response.ok` și `response.json()`.

API-ul de exersat primește nave noi la aceeași adresă, `https://cyberstars.app/api/practice/starships`, cu un `name` și un `class` (`Cargo`, `Shuttle` sau `Explorer`). Răspunde ca un API adevărat, cu un id, dar nu păstrează nimic, așa că ceilalți elevi nu-ți văd niciodată navele. Trimite-i ceva ce nu-i place și răspunde `400`, cu un `error` care spune de ce.

## Strică-l intenționat

Scoate `method: "POST"`. Cererea e un `GET`, iar API-ul îți trimite lista lui, fără să-ți păstreze nava. Apoi trimite chiar obiectul: `body: { obiect: "geaca" }`. Un corp trebuie să fie text, așa că pleacă drept `[object Object]`, iar API-ul răspunde `400`.

---

## Misiune: Raportează-o

**Ce vei vedea**: `reportShip("Comet", "Cargo")` trimite `{"name": "Comet", "class": "Cargo"}` la API-ul de exersat. Dă un promise cu nava cu care a răspuns API-ul, cu noul ei id. Testele îți apelează singure funcția și scriu în consolă ce găsesc, ca `test: reported Comet with the id 6`.

În curând, formularul trackerului va raporta nave. Întâi, scrie funcția care trimite un raport.

- În `tracker.js`, o funcție `async` `reportShip(name, kind)` trimite un POST la `https://cyberstars.app/api/practice/starships`.
- Are un corp JSON cu `name` și `class`, și antetul care spune că e JSON.
- Întoarce nava cu care a răspuns API-ul, citită din JSON-ul lui.
- Când răspunsul nu e ok, aruncă o eroare nouă cu mesajul `The tracker answered `, apoi statusul.

Corpul călătorește ca text: trece-l prin `JSON.stringify`.
