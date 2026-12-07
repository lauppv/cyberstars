Și un ciocan și o șurubelniță pot băga un șurub, dar una dintre ele e clar unealta potrivită. Și `for` și `while` pot repeta lucruri, dar fiecare e potrivită pentru treaba ei.

## Când știi de câte ori: `for`

Când știi numărul de ture înainte să începi, folosește `for`: cinci ture de pistă, fiecare element dintr-o listă, o numărătoare inversă de la 10.

```js
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
```

Tot ce ține de buclă e pe primul ei rând: de unde începe, când se oprește și cum se mișcă.

Iar pentru fiecare element dintr-o listă, `for...of` e și mai simplă.

## Când nu știi: `while`

Când știi doar **când să te oprești**, folosește `while`: până se golește rezervorul, până ghicește jucătorul, până ai strâns destui bani.

```js
let economii = 0;
let saptamani = 0;
while (economii < 50) {
  economii = economii + 6;
  saptamani = saptamani + 1;
}
console.log(saptamani);
```

```text
9
```

Câte săptămâni ca să strângi 50, cu câte 6 pe săptămână? Bucla află.

## Un test simplu

Întreabă-te: „Pot spune de câte ori, înainte să înceapă?”

- Da: `for`.
- Nu, doar când să se oprească: `while`.

## Strică-l intenționat

Treci printr-o listă cu `while`:

```js
let i = 0;
while (i < jocuri.length) {
  console.log(jocuri[i]);
}
```

Nu se termină niciodată. Contorul nu se mișcă, pentru că nu există `i++`. Într-o buclă `for`, pasul contorului e chiar acolo, pe primul rând, așa că e mult mai greu de uitat.

---

## Misiune: Două bucle, două treburi

**Ce vei vedea**: sub `#fuel`, două paragrafe arată:

```text
Destinations: Moon Base. Mars Relay. Europa Outpost. Lunar Gateway. Orbital Yard.
Reserve reached after 5 minutes
```

Pagina orarului arată destinațiile zilei. Arată și cât durează până când combustibilul scade sub o cantitate sigură, rezerva.

- Adaugă un paragraf cu id-ul `destinations`.
- Spune `Destinations: `, apoi fiecare destinație din tabelul zborurilor, în ordine, fiecare urmată de un punct și un spațiu.
- Folosește bucla potrivită ca să treci prin fiecare rând.
- Adaugă un paragraf cu id-ul `reserve`.
- Spune `Reserve reached after `, numărul de minute, apoi ` minutes`: câte minute de ardere, pornind de la combustibilul de pe pagină, până scade combustibilul sub 30.
- Folosește bucla potrivită pentru „până”.
