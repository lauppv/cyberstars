Până acum, scriptul tău vorbește doar cu consola. Pagina însăși nu s-a schimbat deloc. Ca să schimbe pagina, un script trebuie întâi să **găsească** partea pe care vrea s-o schimbe. E ca atunci când arăți cu degetul un loc pe hartă înainte să desenezi pe el.

## Pagina ca un copac

Când browserul îți citește HTML-ul, construiește pagina în memoria lui. Fiecare element stă în elementul care îl ține, ca ramurile unui copac. JavaScript poate ajunge la fiecare dintre ele prin `document`: toată pagina.

## `document.querySelector`

`querySelector` găsește un element după un **selector**, scris exact ca în CSS:

```js
const titlu = document.querySelector("h1");
const lista = document.querySelector("#membri");
const sfat = document.querySelector(".sfat");
```

- `"h1"`: primul `h1` de pe pagină;
- `"#membri"`: elementul cu id-ul `membri`;
- `".sfat"`: primul element cu clasa `sfat`.

Îți dă **primul** element care se potrivește. Îl păstrezi sub un nume, ca să-l folosești mai târziu.

Scrie unul în consolă și consola arată ce element a găsit:

```js
console.log(titlu);
```

```text
<h1>
```

Ăsta e elementul însuși, nu textul lui. Textul îl vei citi în lecția următoare.

## Nu s-a găsit nimic: `null`

Când niciun element nu se potrivește, primești `null`, care înseamnă „nimic”:

```js
console.log(document.querySelector("#membru"));
```

```text
null
```

Nu există `#membru`, doar `#membri`. Un `null` în consolă înseamnă aproape mereu un selector care nu se potrivește: o greșeală de scriere, un `#` sau un `.` lipsă, sau numele greșit.

## Strică-l intenționat

Uită `#`:

```js
const lista = document.querySelector("membri");
```

Primești `null`. Fără `#`, caută un tag numit `<membri>`, ca în CSS. Regulile sunt aceleași ca în foaia ta de stil.

---

## Misiune: Găsește părțile

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
<ul>
<h2>
```

Scriptul listei echipajului ar trebui să poată găsi părțile paginii cu care va lucra.

- În `crew.js`, lista echipajului e găsită după id și scrisă în consolă: consola arată `<ul>`.
- Titlul tablei de serviciu e găsit după id și scris în consolă: consola arată `<h2>`.

Dacă vezi `null`, verifică-ți selectorul.
