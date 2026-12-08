Uită-te la un sertar dezordonat cu borcane numite „x”, „chestie” și „lucru2”. Ar trebui să deschizi fiecare borcan ca să găsești sarea. Și numele dintr-un program sunt etichete, iar numele bune te scutesc de deschis borcane.

## Un nume care spune ce e înăuntru

```js
const m = 12;
const x = 4;
```

Ce sunt astea? Nu știe nimeni, nici măcar tu, săptămâna viitoare. Acum uită-te la asta:

```js
const membri = 12;
const meseInSala = 4;
```

Acum fiecare rând se explică singur. Un nume bun spune **ce este valoarea**, nu doar că e un număr.

## Cum scrii un nume

JavaScript are câteva reguli:

- doar litere, cifre, `_` și `$`: fără spații și fără `-`;
- nu poate începe cu o cifră: `2jucatori` nu e voie, dar `jucatori2` e voie;
- literele mari contează: `scor` și `Scor` sunt două nume diferite.

Când un nume are mai multe cuvinte, le lipești și începi fiecare cuvânt nou cu literă mare: `meseInSala`, `minutePeOrbita`. Asta se numește **camelCase**, pentru că literele mari stau ridicate ca spatele unei cămile. Aproape tot JavaScript-ul se scrie așa.

Numele din cod se scriu fără diacritice: `minutePeOrbita`, nu cu ă și ț. Și cele mai multe programe din lume folosesc nume în engleză, cum vei vedea în misiuni.

## Nici prea lung, nici prea scurt

`n` e prea scurt ca să spună ceva. `numarulDeOameniCareSuntMembriAiClubuluiAcum` e prea lung ca să-l citești. `membri` spune tot. Încearcă să folosești între unul și trei cuvinte.

Câteva cuvinte nu pot fi nume deloc, pentru că le folosește JavaScript însuși: `let`, `const`, `if`, `for` și încă câteva.

## Strică-l intenționat

Folosește un `-` într-un nume:

```js
const mese-in-sala = 4;
```

Primești un `SyntaxError`. JavaScript citește `-` ca pe un minus: `mese` minus `in` minus... și se pierde. De aceea numele folosesc camelCase.

---

## Misiune: Rezervele de oxigen

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Oxygen tanks: 7
Hours per tank: 20
```

Stația ține butelii de oxigen în plus: 7 la număr, iar fiecare ține 20 de ore. Păstrează ambele numere în `crew.js`, cu nume care spun ce sunt.

- Consola arată `Oxygen tanks: 7`.
- Consola arată `Hours per tank: 20`.
- Fiecare număr e păstrat sub un nume în camelCase care spune ce e.
- Rândul care scrie fiecare număr folosește numele lui.
