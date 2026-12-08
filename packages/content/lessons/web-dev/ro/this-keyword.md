Când spui „geanta mea”, cuvântul „mea” înseamnă tu. Când prietenul tău spune „geanta mea”, același cuvânt înseamnă prietenul tău. „Mea” arată spre cel care vorbește. Într-o metodă, JavaScript are un cuvânt ca ăsta: `this`.

## O metodă care își folosește obiectul

Des, o metodă are nevoie de celelalte proprietăți ale obiectului:

```js
const jucator = {
  nume: "Ana",
  scor: 0,
  castiga() {
    this.scor = this.scor + 1;
    console.log(`${this.nume} are ${this.scor} puncte`);
  },
};

jucator.castiga();
jucator.castiga();
```

```text
Ana are 1 puncte
Ana are 2 puncte
```

În `castiga`, `this` e `jucator`: obiectul pe care a fost apelată metoda. `this.scor` e scorul jucătorului, iar metoda îl schimbă, așa că al doilea apel continuă de la 1.

## De ce nu numele obiectului?

Și `jucator.scor` ar merge aici. Dar `this` ține de apel. `jucator.castiga()` înseamnă „`castiga`, cu `this` fiind `jucator`”. Două obiecte pot avea același cod, iar fiecare apel lucrează pe obiectul lui:

```js
const castiga = function () {
  this.scor = this.scor + 1;
};
const ana = { nume: "Ana", scor: 0, castiga };
const mihai = { nume: "Mihai", scor: 5, castiga };

ana.castiga();
mihai.castiga();
console.log(ana.scor, mihai.scor);
```

```text
1 6
```

O funcție, două obiecte, iar fiecare apel și-a schimbat propriul scor. Cu `this`, o metodă merge în continuare și când schimbi numele variabilei care ține obiectul.

## Metode care apelează metode

`this` lasă o metodă să apeleze altă metodă a aceluiași obiect: `this.arata()` din `alege` apelează propria metodă `arata` a obiectului.

## Strică-l intenționat

Scrie metoda ca funcție săgeată: `castiga: () => { this.scor = this.scor + 1; }`. Apelează `jucator.castiga()`, iar consola arată ` are NaN puncte`: niciun nume și niciun număr. Scorul jucătorului nu s-a schimbat deloc. O funcție săgeată n-are un `this` al ei: folosește `this`-ul codului din jurul ei, care nu e jucătorul. Pentru o metodă care folosește `this`, scrie-o pe scurt: `castiga() { ... }`.

---

## Misiune: Tema aleasă rămâne aleasă

**Ce vei vedea**: dă click pe Dark. Pagina spune `Theme: dark`, butonul Dark e acum cel galben, apăsat, iar System nu mai e apăsat.

Pagina spune pe ce temă s-a dat click, dar butonul System rămâne apăsat, orice ai apăsa. Obiectul de setări ar trebui să țină minte tema și să apese butonul potrivit.

- Obiectul `settings` ține tema aleasă într-o proprietate: `system` când se deschide pagina.
- Una dintre metodele lui alege o temă: o păstrează în proprietatea aceea, apoi apelează metoda care o arată, folosind `this` pentru amândouă.
- Arătarea ei scrie `Theme: ` și tema în `#current-theme`.
- Arătarea ei face și ca doar butonul temei alese să spună că e apăsat. Celelalte două spun că nu sunt.
- Un click pe un buton de temă îi alege tema.

O metodă care folosește `this` se scrie `nume() { }`, nu ca funcție săgeată.
