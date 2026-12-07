Nu poți trimite o mașinuță de jucărie într-un mesaj. Dar o poți descrie: „mașinuță roșie, 4 roți, un 7 pe ușă”. Prietenul tău citește cuvintele și știe exact ce mașinuță e. Ca să păstreze date sau să le trimită undeva, programele le transformă des tot în cuvinte, într-un format numit JSON.

## JSON

**JSON** e un fel de a scrie date ca text. Arată aproape ca un obiect JavaScript:

```text
{"nume":"Ana","varsta":12,"animale":["pisica","peste"]}
```

Diferențele: fiecare cheie e între ghilimele duble, iar textele sunt și ele între ghilimele duble, niciodată simple. Și nu există funcții, doar date: texte, numere, `true` și `false`, `null`, array-uri și obiecte. Aproape orice limbaj și orice site îl poate citi, așa că e felul obișnuit de a salva și trimite date.

## `JSON.stringify`

`JSON.stringify` transformă o valoare într-un text JSON:

```js
const jucator = { nume: "Ana", scor: 12, gata: false };
const text = JSON.stringify(jucator);

console.log(text);
console.log(typeof text);
```

```text
{"nume":"Ana","scor":12,"gata":false}
string
```

Obiectul a devenit un singur text. `typeof` spune ce fel de valoare e ceva: aici `string`, un text, nu mai e un obiect. Nu mai poți scrie `text.nume` acum: sunt doar litere.

Merg și array-urile: `JSON.stringify([1, 2, 3])` dă textul `[1,2,3]`.

## Ce lasă JSON deoparte

O funcție nu e date, așa că `JSON.stringify` o lasă deoparte. O proprietate a cărei valoare e `undefined` e lăsată deoparte și ea:

```js
const animal = { nume: "Rex", varsta: undefined, latra() {} };
console.log(JSON.stringify(animal));
```

```text
{"nume":"Rex"}
```

Ca să păstrezi doar unele proprietăți, fă un obiect mic doar cu ele și transformă-l pe el în JSON.

## Strică-l intenționat

Pune obiectul direct într-un text: `` `Salvat: ${jucator}` ``. Primești `Salvat: [object Object]`, ca la orice obiect într-un text. Doar `JSON.stringify` scrie ce e înăuntru. Apoi apelează-l pe un obiect care are o proprietate pe care n-o voiai: ajunge și ea în text. JSON scrie tot ce ține obiectul, în afară de funcții.

---

## Misiune: Setările ca text

**Ce vei vedea**: sub setări, pagina spune:

```text
As text: {"theme":"system","motion":"full"}
```

Dă click pe Dark și spune `As text: {"theme":"dark","motion":"full"}`.

În curând, setările vor fi salvate în browser, ca text. Ca să vezi ce se va salva, pagina ar trebui să-l arate.

- După cutia cu setări, adaugă un paragraf cu id-ul `settings-text`.
- Spune `As text: `, apoi textul JSON al unui obiect cu două proprietăți, `theme` și `motion`, care țin tema și mișcarea alese.
- Apare când se deschide pagina, cu tot cu mișcare.
- Se schimbă de fiecare dată când e aleasă o temă.

Fă un obiect mic cu cele două proprietăți și transformă-l pe el în JSON.
