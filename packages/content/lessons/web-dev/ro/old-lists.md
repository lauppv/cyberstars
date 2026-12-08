Fă o poză unei mulțimi de oameni. Apoi mai intră trei. Numără oamenii din poză: e tot numărul vechi. Poza arată momentul în care ai făcut-o. O listă de la `querySelectorAll` e ca poza aceea.

## O listă e o poză

```js
const jocuri = document.querySelectorAll("#jocuri li");
console.log(jocuri.length);

const element = document.createElement("li");
element.textContent = "darts";
document.querySelector("#jocuri").append(element);

console.log(jocuri.length);
```

```text
2
2
```

Acum pagina are 3 jocuri, dar `jocuri` spune tot 2. `querySelectorAll` s-a uitat la pagină **o singură dată**, când a rulat rândul acela, și a păstrat ce a găsit atunci. Elementele pe care le adaugi sau le scoți mai târziu nu o schimbă. O listă de felul ăsta e o **poză**: o fotografie rapidă a unui moment.

## Uită-te din nou când ai nevoie

Ca să afli numărul **acum**, întreabă din nou, în momentul în care ai nevoie:

```js
console.log(document.querySelectorAll("#jocuri li").length);
```

```text
3
```

De aceea o funcție care arată un număr ar trebui să-și facă propriul `querySelectorAll`, în ea:

```js
function arataNumar() {
  const numar = document.querySelectorAll("#jocuri li").length;
  document.querySelector("#numar").textContent = `${numar} jocuri`;
}
```

Apeleaz-o după fiecare adăugare și fiecare scoatere și va fi mereu corectă.

## Strică-l intenționat

Păstrează o listă de când s-a deschis pagina și folosește-o în funcție:

```js
const jocuri = document.querySelectorAll("#jocuri li");
function arataNumar() {
  document.querySelector("#numar").textContent = `${jocuri.length} jocuri`;
}
```

Adaugă un joc și apelează `arataNumar()`: numărul nu se schimbă. Numără poza veche. Când un număr nu se schimbă, de obicei e o listă veche.

---

## Misiune: O numărătoare care ține pasul

**Ce vei vedea**: numărătoarea spune `4 crew members on board`. Adaugă un recrut și spune `5 crew members on board`. Scoate-l pe ultimul și spune din nou 4.

Numărătoarea ta spune câți membri are echipajul. Dar când adaugi sau scoți un recrut, nu se schimbă.

- După fiecare click pe `Add a rookie`, numărătoarea arată câte elemente are lista echipajului în momentul acela, apoi ` crew members on board`.
- După fiecare click pe `Remove the last`, face la fel.
- Când se deschide pagina, numărătoarea e și ea corectă.
