Gândește-te la un colier. Începi cu o ață goală și adaugi câte o mărgea, până e gata. O buclă poate construi o bucată de text la fel: începi cu nimic și adaugi o bucată la fiecare tură.

## Începi gol, adaugi la fiecare tură

```js
const jocuri = ["sah", "carti", "darts"];
let lista = "";
for (let i = 0; i < jocuri.length; i++) {
  lista = lista + jocuri[i] + "! ";
}
console.log(lista);
```

```text
sah! carti! darts!
```

Pas cu pas:

- `let lista = ""`: un **string gol**, două ghilimele fără nimic între ele. E `let`, pentru că se va schimba;
- la fiecare tură, `lista = lista + jocuri[i] + "! "`: ia ce are `lista` până acum, adaugă următorul joc și `"! "` la sfârșit și păstrează rezultatul;
- după buclă, `lista` ține toată propoziția.

Tură cu tură, `lista` crește: `"sah! "`, apoi `"sah! carti! "`, apoi `"sah! carti! darts! "`.

## Apoi pune-o pe pagină

Întâi o construiești, apoi o scrii o singură dată:

```js
document.querySelector("#jocuri").textContent = lista;
```

Ai putea scrie și în buclă. Dar fiecare tură ar înlocui textul, așa că ai vedea doar ultimul joc.

## Strică-l intenționat

Fă stringul în buclă:

```js
for (let i = 0; i < jocuri.length; i++) {
  let lista = "";
  lista = lista + jocuri[i] + "! ";
}
console.log(lista);
```

Primești o eroare: `lista is not defined`. Un `let` făcut între `{ }` există doar acolo și începe din nou gol la fiecare tură. Stringul pe care îl construiești trebuie făcut **înainte** de buclă.

---

## Misiune: Toată lumea la bord

**Ce vei vedea**: `crew.html` arată tot echipajul pe un singur rând, sub numărătoarea echipajului. De exemplu:

```text
Mara Vega. Tomas Okafor. Ines Lindqvist. Kenji Arano.
```

Lista echipajului arată tot echipajul pe un rând, construit din lista echipajului.

- Sub numărătoarea echipajului, adaugă un paragraf cu id-ul `everyone`.
- Scriptul scrie în el fiecare nume de pe lista echipajului, în ordine.
- După fiecare nume vine un punct și un spațiu.
- Numele vin din lista de pe pagină.
