Într-o școală, fiecare clasă are o sală. Cele mai multe lucruri din ea rămân acolo. Dar biblioteca școlii împrumută cărți oricărei clase care cere. Nu împrumută tot, doar ce pune pe raftul de împrumut. Și un modul poate avea un raft de împrumut.

## `export`

Într-un modul, totul rămâne înăuntru. `export` înaintea unui `const`, a unei `function` sau a unei `class` o pune pe raft, ca alte module s-o poată folosi:

```js
export const SCOALA = "Scoala de pe Deal";

export function saluta(nume) {
  return `Bine ai venit la ${SCOALA}, ${nume}!`;
}

function secret() {
  return "doar pentru fisierul asta";
}
```

`SCOALA` și `saluta` sunt **exportate**: alte fișiere le pot lua. `secret` nu e: rămâne un ajutor al fișierului ăstuia. Un fișier poate exporta oricâte lucruri vrea, fiecare cu numele lui.

Le poți și înșira la final, pe toate deodată:

```js
export { SCOALA, saluta };
```

## De ce împarți codul în fișiere

Trackerul încarcă date în trei locuri: navele, numărul echipajului, panoul echipajului. De fiecare dată, face aceiași pași: `fetch`, verifică `ok`, aruncă, citește JSON. Cu un fișier doar pentru vorbit cu API-ul, pașii ăștia sunt scriși o singură dată, iar fiecare pagină care are nevoie de API îi poate folosi. Fișierul trackerului se scurtează și se citește mai ușor.

## Strică-l intenționat

Scoate `export` dinaintea lui `saluta`. Nu se strică nimic în fișierul ăsta, dar alt fișier care cere `saluta` nu primește nimic. Apoi exportă același nume de două ori. Browserul refuză fișierul: un nume poate fi pe raft o singură dată.

---

## Misiune: Fișierul API-ului

**Ce vei vedea**: un fișier nou, `api.js`, exportă cele două adrese și o funcție. `getJson(CREW_URL)` dă un promise cu lista echipajului. Testele îți iau singure fișierul și scriu în consolă ce găsesc, ca `test: api.js shares CREW_URL, SHIPS_URL, getJson`.

Vorbitul cu API-ul de exersat ar trebui să stea în fișierul lui, gata pentru fiecare pagină.

- `api.js` exportă `SHIPS_URL` și `CREW_URL`: adresele pentru nave și echipaj ale API-ului de exersat.
- Exportă o funcție `async` `getJson(url)` care cere adresa cu `fetch`.
- Când răspunsul nu e ok, `getJson` aruncă o eroare nouă cu mesajul `The tracker answered `, apoi statusul.
- Dacă nu, întoarce ce ține răspunsul, citit ca JSON.
- Trackerul merge ca înainte. Încă nu folosește nimic `api.js`: asta e lecția următoare.

`getJson` dă datele, nu răspunsul.
