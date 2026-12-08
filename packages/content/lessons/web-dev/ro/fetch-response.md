Când scrii o adresă în browser și apeși Enter, browserul cere pagina aceea unui calculator de undeva. Apoi arată ce vine înapoi. Și un script poate cere lucruri la fel, fără să plece de pe pagină. Așa își ia o aplicație de vreme vremea de azi sau un joc cele mai bune scoruri.

Cuvinte noi în lecția asta:

| Cuvânt   | Ce înseamnă                                                         |
| -------- | ------------------------------------------------------------------- |
| API      | O adresă căreia programele îi cer date, nu o pagină web.            |
| `fetch`  | Funcția pe care o folosește un script ca să ceară ceva unei adrese. |
| response | Răspunsul care vine înapoi de la celălalt calculator.               |
| status   | Un număr din răspuns care spune cum a mers.                         |

## O adresă care răspunde

Pentru cursul ăsta, CyberStars are un mic **API de exersat**. Un API e un fel prin care programele vorbesc între ele. API-ul de exersat e o adresă care răspunde cu date despre stație, nu cu o pagină web. Deschide adresa asta într-un tab nou:

```text
https://cyberstars.app/api/practice/starships
```

Vezi o listă de nave. E scrisă într-un fel pe care programele îl citesc ușor. Asta va arăta trackerul tău. API-ul de exersat e același pentru toată lumea și nu se schimbă niciodată, așa că nu-l poți strica.

## `fetch`

`fetch` cere unei adrese ce are. Răspunsul vine mai târziu, prin internet, așa că `fetch` îți dă întâi un promise. Îl aștepți cu `await`, într-o funcție `async`:

```js
async function cereVremea() {
  const raspuns = await fetch("https://weather.example/today");
  console.log(raspuns.status);
}

cereVremea();
```

```text
200
```

Când promise-ul e gata, ține un **răspuns** (în engleză, response): răspunsul de la celălalt calculator. Înainte să citești ce e în el, uită-te la `status`. Statusul e un număr care spune cum a mers:

- `200`: totul e bine, iată ce ai cerut.
- `404`: nu e nimic la adresa asta.
- `500` sau `503`: celălalt calculator are o problemă chiar acum.

Ai văzut deja `404` pe site-uri, ca „Page not found”. E același număr.

## Strică-l intenționat

Lasă deoparte `await`: `const raspuns = fetch(...)`. Acum `raspuns` e promise-ul, nu răspunsul. Așa că `raspuns.status` e `undefined`, iar consola arată `undefined`.

Apoi fă o greșeală de scriere în adresă, ca `/starship` fără s. API-ul răspunde tot, dar statusul e `404`: nu e nimic la adresa aceea. Scriptul nu se oprește. Primește un răspuns care spune că adresa e greșită.

---

## Misiune: Salut, tracker

**Ce vei vedea**: deschide trackerul. O clipă, rândul spune în continuare că se încarcă. Imediat ce răspunde API-ul de exersat, rândul spune:

```text
The tracker answered 200
```

Trackerul tău rulează încă radarul din lecțiile trecute, `scanRadar`. E timpul să te oprești din joacă și să întrebi API-ul adevărat. Deschide `tracker.js`.

- Scrie o funcție `async` numită `loadShips`.
- `loadShips` întreabă `https://cyberstars.app/api/practice/starships` cu `fetch`.
- Când vine răspunsul, scrie în paragraful cu id-ul `tracker-status`: `The tracker answered `, apoi statusul răspunsului.
- Numărul vine din răspuns. Dacă API-ul răspunde într-o zi `503`, rândul spune `The tracker answered 503`.
- Până vine răspunsul, rândul își păstrează textul de încărcare.
- Când se deschide pagina, scriptul apelează `loadShips`. Radarul nu mai rulează.
