În multe aplicații, când duci mouse-ul pe un buton, apare o mică etichetă: „Salvează”, „Șterge”. Eticheta aia e un atribut, `title`. Un script poate scrie sau citi atribute de felul ăsta, la fel cum scrie text.

## `getAttribute`

```js
const link = document.querySelector("#link-reguli");
console.log(link.getAttribute("href"));
```

```text
reguli.html
```

`getAttribute` dă valoarea unui atribut, ca string, exact cum e scrisă în HTML. Un atribut care nu există dă `null`.

## `setAttribute`

```js
link.setAttribute("title", "Citeste regulile clubului");
```

Între paranteze intră două lucruri: numele atributului, apoi valoarea lui. Dacă atributul există, valoarea lui e înlocuită. Dacă nu, e adăugat. Du mouse-ul pe link și apare eticheta.

Merge pentru orice atribut: `alt` pe o poză, `href` pe un link, `title` pe orice.

## Strică-l intenționat

Dă-i un singur lucru lui `setAttribute`:

```js
link.setAttribute("title");
```

```text
TypeError: Failed to execute 'setAttribute': 2 arguments required, but only 1 present.
```

Are nevoie de un nume **și** de o valoare, de fiecare dată. Iar `getAttribute("titel")`, scris greșit, dă `null`. Când un atribut pare să lipsească, verifică-i întâi numele.

---

## Misiune: Etichete pe coduri

**Ce vei vedea**: du mouse-ul pe SL-104 din tabelul zborurilor și apare o etichetă:

```text
Flight SL-104 to Lunar Gateway
```

Un cod de zbor ca SL-104 nu spune mare lucru singur. Cu mouse-ul deasupra, ar trebui să spună unde merge zborul.

- Fiecare celulă cu codul unui zbor din tabel primește un atribut `title`, scris de script.
- Titlul spune `Flight `, codul, `to` și destinația din rândul lui.
- Codul și destinația sunt citite din celulele rândului.
