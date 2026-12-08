Până acum, scripturile tale schimbă ce e **în** elemente: textul lor. Dar pagina poate și să crească. O aplicație de chat adaugă o bulă nouă pentru fiecare mesaj, iar o aplicație de sarcini adaugă un rând nou pentru fiecare sarcină. Scriptul face un element nou și îl pune pe pagină.

## `createElement`: fă unul

```js
const element = document.createElement("li");
element.textContent = "darts";
```

`document.createElement("li")` face un `li` nou și gol, ca și cum ai fi scris `<li></li>`. Apoi îl umpli ca pe orice element. Dar încă nu e pe pagină. E în memoria scriptului și așteaptă un loc.

## `append`: pune-l pe pagină

```js
document.querySelector("#jocuri").append(element);
```

`append` pune elementul nou **în** altul, la **sfârșitul** lui. Acum lista `#jocuri` are un element în plus, jos, iar pagina îl arată.

Pune-le pe amândouă la un click:

```js
let adaugate = 0;
document.querySelector("#adauga").addEventListener("click", () => {
  adaugate = adaugate + 1;
  const element = document.createElement("li");
  element.textContent = `Joc nou ${adaugate}`;
  document.querySelector("#jocuri").append(element);
});
```

Fiecare click face un `li` nou, „Joc nou 1”, „Joc nou 2”... și îl adaugă la sfârșit.

## Strică-l intenționat

Fă elementul o singură dată, în afara click-ului:

```js
const element = document.createElement("li");
document.querySelector("#adauga").addEventListener("click", () => {
  element.textContent = "Joc nou";
  document.querySelector("#jocuri").append(element);
});
```

Dă click de trei ori: primești un **singur** element nou. Există un singur element, așa că fiecare `append` mută același element din nou la sfârșit. Fiecare element nou are nevoie de `createElement`-ul lui.

---

## Misiune: Recruți

**Ce vei vedea**: sub numărătoarea echipajului, un buton spune `Add a rookie`. Fiecare click adaugă un nume nou la sfârșitul listei echipajului: `Rookie 1`, apoi `Rookie 2` și așa mai departe.

Membri noi, numiți recruți, se alătură echipajului tot timpul. Lista echipajului primește un buton ca să-i adauge pe listă.

- Adaugă un buton cu id-ul `add-rookie`.
- Butonul spune `Add a rookie`.
- Fiecare click adaugă un element nou la sfârșitul listei echipajului, `#crew`.
- Primul element nou e `Rookie 1`, al doilea e `Rookie 2` și așa mai departe.
