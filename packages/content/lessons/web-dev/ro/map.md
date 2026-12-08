La o brutărie, o tavă cu biscuiți simpli intră într-o mașină care pune ciocolată pe fiecare. Iese o tavă nouă: același număr de biscuiți, în aceeași ordine, fiecare schimbat la fel. `map` e mașina asta pentru array-uri.

## Schimbi fiecare element cu o buclă

Ca să obții prețurile unui meniu cu 10% reducere, ai scrie o buclă care construiește un array nou:

```js
const preturi = [20, 50, 10];
const reducere = [];
for (const pret of preturi) {
  reducere.push(pret * 0.9);
}
console.log(reducere);
```

```text
[18, 45, 9]
```

## `map`

`map` face bucla asta pentru tine. Îi dai o funcție, iar el o apelează pe fiecare element, în ordine. Ce dă înapoi funcția devine elementul noului array:

```js
const preturi = [20, 50, 10];
const reducere = preturi.map((pret) => pret * 0.9);

console.log(reducere);
console.log(preturi);
```

```text
[18, 45, 9]
[20, 50, 10]
```

Funcția e funcția săgeată scurtă pe care o știi. Primește un element, `pret`, și dă înapoi `pret * 0.9`. Noul array are mereu tot atâtea elemente cât cel vechi. Iar array-ul vechi rămâne cum era.

## Orice schimbare vrei

Funcția poate transforma un element în orice, inclusiv într-un text:

```js
const animale = ["pisica", "caine", "peste"];

console.log(animale.map((animal) => animal.toUpperCase()));
console.log(animale.map((animal) => `Animalul meu: ${animal}`));
console.log(animale.map((animal) => animal.length));
```

```text
["PISICA", "CAINE", "PESTE"]
["Animalul meu: pisica", "Animalul meu: caine", "Animalul meu: peste"]
[6, 5, 5]
```

Un `map` vine des chiar înaintea unui `join`: întâi schimbi fiecare element, apoi faci din ele un singur rând.

## Strică-l intenționat

Scrie funcția cu acolade și uită `return`:

```js
const mari = animale.map((animal) => {
  animal.toUpperCase();
});
console.log(mari);
```

```text
[undefined, undefined, undefined]
```

Funcția calculează fiecare cuvânt cu majuscule, apoi îl aruncă: cu acolade, o funcție nu dă înapoi nimic dacă nu spune `return`. `map` face tot un array cu trei elemente, dar fiecare e `undefined`. Scrie `return animal.toUpperCase();` sau lasă deoparte acoladele, ca în funcția săgeată scurtă.

---

## Misiune: Indicative

**Ce vei vedea**: sub numărul celor de serviciu, pagina de bord spune:

```text
Call signs: VEGA / ORION / LYRA / ALTAIR / NOVA / RIGEL
```

La stație, echipajul folosește **indicative**: fiecare nume cu majuscule, ca să nu le încurce nimeni.

- Sub `#duty-count`, adaugă un paragraf cu id-ul `call-signs`.
- Spune `Call signs: `, apoi fiecare nume de pe lista celor de serviciu cu majuscule, în aceeași ordine.
- Între două nume e un `/`, cu câte un spațiu de fiecare parte.
- Celelalte rânduri din panoul celor de serviciu păstrează numele cum sunt scrise.
