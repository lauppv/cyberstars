O scrisoare vine într-un plic. Plicul îți spune că a ajuns și cine a trimis-o, dar ca să citești scrisoarea, trebuie să-l deschizi. Un răspuns de la `fetch` e plicul: `status`-ul lui spune cum a mers. Ce aduce e înăuntru, iar deschiderea lui mai cere un pas.

## Din nou JSON

Deschide din nou într-un tab adresa API-ului de exersat și uită-te ce trimite:

```text
[{"id":1,"name":"Aurora","class":"Cargo","status":"Docked","crew":4}, ...]
```

Știi asta de pe pagina de setări: e **JSON**, date scrise ca text. Un array între paranteze pătrate, obiecte între acolade. API-urile răspund aproape mereu în JSON, pentru că îl poate citi orice limbaj.

## `response.json()`

`response.json()` citește textul răspunsului și transformă JSON-ul în date adevărate, ca `JSON.parse`. Și cititul durează, pentru că textul s-ar putea să încă sosească. Așa că dă înapoi un promise, pe care îl aștepți cu `await`:

```js
async function incarcaScoruri() {
  const raspuns = await fetch("https://game.example/scores");
  const scoruri = await raspuns.json();
  console.log(scoruri.length + " scoruri");
  console.log(scoruri[0]);
}
```

```text
3 scoruri
{player: "Ana", points: 120}
```

Două `await`-uri: unul pentru plic și unul pentru scrisoarea din el. După asta, `scoruri` e un array obișnuit de obiecte, de felul celor pe care le folosești de la orarul zborurilor: `scoruri.length`, `scoruri[0].player`, o buclă `for...of`. Cheile `player` și `points` sunt cum le-a scris API-ul, așa că le citești exact așa.

## Strică-l intenționat

Scrie `await raspuns.text()` în loc de `.json()`. `.text()` îți dă scrisoarea ca un singur text lung, nu ca date, iar `length`-ul lui numără litere, nu scoruri. Apoi lasă deoparte al doilea `await`: `scoruri` e un promise, iar `scoruri.length` e `undefined`.

---

## Misiune: Câte?

**Ce vei vedea**: deschide trackerul. Când răspunde API-ul de exersat, rândul spune:

```text
5 starships near the station
```

Trackerul știe că API-ul a răspuns. Acum ar trebui să citească ce a spus.

- `loadShips` citește răspunsul ca JSON: o listă de nave.
- Scrie în `#tracker-status` câte nave are lista, apoi ` starships near the station`.
- Cu altă listă, numărul o urmează, și când e 0.

Sunt două promise-uri de așteptat: răspunsul, apoi ce e în el.
