Nimeni nu scrie „2031, luna 4, ziua 14” pe o felicitare de ziua cuiva. Scriem „miercuri, 14 mai” în cuvinte, cum citesc oamenii datele. Să pui singur cap la cap numerele unei date e mult de lucru. Datele au metode care le scriu pentru oameni.

## `toLocaleDateString`

`toLocaleDateString` dă data ca text, cum o scriu oamenii care vorbesc o limbă. Primul lucru dintre paranteze e limba, ca un cod scurt. `"en-US"` e engleza cum se scrie în Statele Unite:

```js
const zi = new Date();
console.log(zi.toLocaleDateString("en-US"));
```

Pe 14 mai 2031, arată:

```text
5/14/2031
```

E scurtă, cu luna întâi, cum o scriu americanii. `"en-GB"`, engleza cum se scrie în Marea Britanie, dă `14/05/2031`, cu ziua întâi. Iar `"ro-RO"`, româna, dă `14.05.2031`.

## Alegi părțile

Al doilea lucru dintre paranteze e un obiect care spune ce părți să scrie și cum:

```js
console.log(
  zi.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
);
```

```text
Wednesday, May 14, 2031
```

Fiecare cheie e o parte a datei, iar valoarea ei spune cum s-o scrie. `"long"` e cuvântul întreg (Wednesday, May), `"short"` e unul scurt (Wed, May), iar `"numeric"` e un număr. O parte pe care o lași deoparte nu se scrie. Browserul pune virgulele și ordinea, cum vrea limba.

## `toLocaleTimeString`

`toLocaleTimeString` face la fel pentru oră:

```js
console.log(zi.toLocaleTimeString("en-US"));
console.log(zi.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
```

La nouă și jumătate dimineața, arată:

```text
9:30:00 AM
9:30 AM
```

`"2-digit"` scrie un număr cu cel puțin două cifre: 9:05, niciodată 9:5. În engleza americană, orele merg de la 1 la 12, cu AM înainte de prânz (12:00 ziua) și PM după.

## Strică-l intenționat

Construiește singur ora: `` `${zi.getHours()}:${zi.getMinutes()}` ``. La 9:05 primești `9:5`: `getMinutes` dă numărul 5, fără un 0 în față. Iar seara spune `21:5`, nu `9:05 PM`. Las-o pe `toLocaleTimeString` să se ocupe: știe cum scrie fiecare limbă o oră.

---

## Misiune: Data de azi

**Ce vei vedea**: miercuri, 14 mai 2031, la 9:30 dimineața, sub salut, scrie:

```text
Wednesday, May 14, 2031
Last update: 9:30 AM
```

Sub salut, pagina de bord ar trebui să arate data de azi în cuvinte și ora la care a fost actualizată ultima dată.

- Sub `#greeting`, adaugă un paragraf cu id-ul `today-date`, apoi unul cu id-ul `last-update`.
- `#today-date` arată data de azi cum o scrie pe larg engleza americană: ziua săptămânii, luna în cuvinte, ziua și anul, ca în exemplu.
- `#last-update` spune `Last update: `, apoi ora cum o scrie engleza americană: ora, minutele cu două cifre și AM sau PM.
