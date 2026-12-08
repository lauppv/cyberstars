Când sortezi rufele, sari peste șosetele găurite. Nu te oprești din sortat. Treci doar la următoarea șosetă. O buclă poate sări peste o tură la fel și poate continua cu restul.

## `continue`

`continue` sare imediat la următoarea tură și lasă deoparte restul turei curente:

```js
const scoruri = [12, -1, 8, -1, 5];
let total = 0;
for (const scor of scoruri) {
  if (scor === -1) {
    continue;
  }
  total = total + scor;
}
console.log(total);
```

```text
25
```

Un scor de `-1` înseamnă „n-a jucat”. Pentru scorurile astea, `continue` sare peste adunare și trece direct la următorul scor. Celelalte se adună: 12 + 8 + 5.

## `break` sau `continue`?

- `break`: oprește toată bucla. „L-am găsit.”
- `continue`: sari peste ăsta și continuă. „Nu ăsta, următorul!”

## E ca un `else`

Ai putea scrie același lucru cu un `if` în jurul adunării:

```js
for (const scor of scoruri) {
  if (scor !== -1) {
    total = total + scor;
  }
}
```

Merg amândouă. `continue` e util când sunt mai multe rânduri de sărit sau mai multe motive de sărit. Fiecare motiv primește un `if` scurt la începutul buclei, iar treaba principală rămâne dedesubt, fără să se mute spre dreapta.

## Strică-l intenționat

Pune adunarea înainte de `continue`:

```js
for (const scor of scoruri) {
  total = total + scor;
  if (scor === -1) {
    continue;
  }
}
```

```text
23
```

`-1`-urile au fost adunate înainte de săritură: prea târziu. `continue` sare doar peste ce vine **după** el în tură.

---

## Misiune: Încă în zbor

**Ce vei vedea**: sub `#first-delay`, un paragraf spune:

```text
4 flights still flying
```

Orarul numără zborurile care încă zboară azi: toate zborurile, în afară de cele anulate.

- Adaugă un paragraf cu id-ul `active-count`.
- O buclă trece prin fiecare rând al tabelului zborurilor.
- Un rând a cărui stare e `Cancelled` e sărit cu `continue`.
- Orice alt rând e numărat.
- Paragraful spune numărul, apoi ` flights still flying`.
