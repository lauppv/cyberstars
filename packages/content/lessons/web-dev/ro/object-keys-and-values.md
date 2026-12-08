Uită-te la cuprinsul de la începutul unei cărți: o listă cu numele capitolelor, fără capitole. Sau gândește-te la o listă doar cu numerele paginilor. Uneori nu-ți trebuie toată cartea, ci doar una dintre cele două liste. Un obiect îți poate da cheile lui ca listă, sau valorile.

## `Object.keys`: cheile ca array

`Object.keys` primește un obiect și dă înapoi un array cu cheile lui:

```js
const animale = { pisica: "Tom", caine: "Rex", peste: "Bulbuc" };

console.log(Object.keys(animale));
```

```text
["pisica", "caine", "peste"]
```

Se scrie puțin altfel decât metodele pe care le știi: nu `animale.keys()`, ci `Object.keys(animale)`, cu obiectul între paranteze. `Object`, cu O mare, e același pentru fiecare obiect și ține ajutoarele astea.

## `Object.values`: valorile ca array

`Object.values` dă valorile, în aceeași ordine:

```js
console.log(Object.values(animale));
```

```text
["Tom", "Rex", "Bulbuc"]
```

## Tot ce poate face un array

Răspunsul e un array adevărat, așa că tot ce știi despre array-uri merge pe el:

```js
const chei = Object.keys(animale);

console.log(`${chei.length} animale`);
console.log(`Avem: ${chei.join(", ")}`);
console.log(Object.values(animale).includes("Rex"));
```

```text
3 animale
Avem: pisica, caine, peste
true
```

`length` numără cheile, `join` face un rând din ele, iar `includes` caută o valoare. Un obiect n-are singur niciuna dintre ele.

## Strică-l intenționat

Întreabă chiar obiectul câte chei are:

```js
console.log(animale.length);
```

```text
undefined
```

Un obiect n-are `length`: `animale.length` caută o cheie numită „length”, iar ea nu există. Numără cheile cu `Object.keys(animale).length`. Iar când pui obiectul într-un text, primești `[object Object]`, niciodată valorile lui. Transformă-l întâi într-un array, apoi folosește `join`.

---

## Misiune: Despre numere

**Ce vei vedea**: sub carduri, pagina de bord spune:

```text
6 numbers on the dashboard
Numbers for: Crew on board, Oxygen, Water, Next launch, Power, Days in orbit
Values: 6 / 98% / 1,240 litres / Friday / 87% / 412
```

Sub carduri, pagina de bord ar trebui să spună câte numere arată, care sunt și toate valorile lor pe un rând.

- Sub carduri, înainte de săptămână, adaugă trei paragrafe cu id-urile `stat-count`, `stat-names` și `stat-values`, în ordinea asta.
- `#stat-count` spune câte chei are obiectul cardurilor, apoi ` numbers on the dashboard`.
- `#stat-names` spune `Numbers for: `, apoi cheile obiectului, cu o virgulă și un spațiu între ele.
- `#stat-values` spune `Values: `, apoi valorile lui, cu un `/` între ele și câte un spațiu de fiecare parte.

Un obiect n-are `length`, dar array-ul cheilor lui are.
