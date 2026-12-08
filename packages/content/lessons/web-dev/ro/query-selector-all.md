Profesoara citește catalogul și strigă fiecare elev, nu doar pe primul. `querySelector` găsește doar **primul** element care se potrivește. Ca să le găsești pe toate, există o a doua unealtă.

## `querySelectorAll`

```js
const membri = document.querySelectorAll("#membri li");
console.log(membri.length);
```

```text
4
```

`querySelectorAll` primește un selector, ca `querySelector`. Îți dă **fiecare** element care se potrivește, în ordinea lor de pe pagină. `"#membri li"` alege fiecare `li` din elementul cu id-ul `membri`.

Ce primești merge ca un array. Are un `length`, iar elementele lui au indexuri de la 0:

```js
console.log(membri[0].textContent);
```

```text
Ana Popescu
```

## Cum numeri ce e pe pagină

Asta e marea folosință: pagina însăși spune câte sunt. Adaugă un membru în HTML și scriptul numără unul în plus, fără să schimbi nimic în JavaScript.

```js
const numar = document.querySelectorAll(".card").length;
document.querySelector("#total").textContent = `${numar} carduri`;
```

## Nu s-a găsit nimic

Dacă nu se potrivește nimic, nu primești `null`, ca la `querySelector`. Primești o listă goală, cu `length` 0.

## Strică-l intenționat

Folosește din greșeală `querySelector`:

```js
const membri = document.querySelector("#membri li");
console.log(membri.length);
```

```text
undefined
```

`querySelector` a dat doar primul `li`: un singur element, care nu are lungime. Fără `All`, numărătoarea dispare.

---

## Misiune: Numără echipajul

**Ce vei vedea**: `crew.html` arată rândul ăsta sub lista echipajului:

```text
4 crew members on board
```

Numărul membrilor echipajului ar trebui să vină chiar din lista echipajului, nu dintr-un număr scris de tine.

- Sub lista echipajului, adaugă un paragraf cu id-ul `roster`.
- Scriptul scrie în el câte elemente are lista echipajului, apoi ` crew members on board`.
- Adaugă un nume pe listă și se schimbă și numărul.
