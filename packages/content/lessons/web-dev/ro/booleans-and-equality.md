„Plouă?” „Ai mai mult de 12 ani?” „E deschis magazinul?” Unele întrebări au doar două răspunsuri: da sau nu. Programele pun tot timpul întrebări de felul ăsta, iar JavaScript are câte o valoare pentru fiecare răspuns: `true` și `false`.

## Booleeni

`true` și `false` sunt valori, ca numerele și stringurile. Se numesc **booleeni**. Nu au ghilimele: `true` e un boolean, dar `"true"` e doar un cuvânt.

```js
const usaDeschisa = true;
console.log(usaDeschisa);
```

```text
true
```

## Comparațiile dau un boolean

O comparație pune o întrebare, iar răspunsul ei e `true` sau `false`:

```js
console.log(12 > 8);
console.log(12 < 8);
console.log(12 >= 12);
console.log(5 <= 3);
```

```text
true
false
true
false
```

- `>` mai mare decât, `<` mai mic decât;
- `>=` mai mare sau egal cu, `<=` mai mic sau egal cu.

Le-ai folosit deja în buclele `for`: `i <= 3` e o întrebare pe care bucla o pune înaintea fiecărei ture.

## Cum compari stringuri

Poți compara și stringuri, literă cu literă, ca pe cuvintele dintr-un dicționar:

```js
console.log("ananas" < "banana");
console.log("08:30" < "10:00");
```

```text
true
true
```

Orele scrise cu două cifre, două puncte și două cifre se compară exact ca pe ceas: `"08:30"` vine înainte de `"10:00"`. Asta merge doar când fiecare oră începe cu zeroul ei. `"8:30"` ar veni **după** `"10:00"`, pentru că caracterul `8` vine după `1`.

## Strică-l intenționat

Compară numere de pe pagină fără `Number()`:

```js
console.log("9" > "10");
```

```text
true
```

Ca stringuri, `"9"` vine după `"1"`, așa că `"9"` e „mai mare”. Numerele de pe pagină trebuie să devină numere înainte să le compari.

---

## Misiune: Înainte de zece

**Ce vei vedea**: când se deschide `schedule.html`, consola arată:

```text
First flight leaves before 10:00: true
```

Site-ul tău primește încă un script, `schedule.js`, pentru pagina orarului. Prima lui treabă: să spună dacă primul zbor de pe tablă pleacă înainte de 10:00.

- `schedule.html` încarcă `schedule.js` din head, cu `defer`.
- Consola arată `First flight leaves before 10:00: `, apoi `true` sau `false`.
- Răspunsul vine din ora de plecare din primul rând al tabelului zborurilor.
- Schimbă ora aceea în `11:15` și consola spune `false`.

Orele de pe tablă încep cu un zero, așa că se compară ca pe ceas.
