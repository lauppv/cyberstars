„Câte nopți mai sunt până la ziua mea?” Copiii mici întreabă asta în fiecare seară. Ca să răspunzi, numeri zilele din calendar de azi până la ziua lor. Și un script le poate număra, scăzând o dată din alta.

## O dată dintr-un text

`new Date()` fără nimic între paranteze e acum. Cu un text ca `"2031-05-17"`, cum scrie o căsuță de dată o dată, e ziua aceea, la miezul nopții:

```js
const aniversare = new Date("2031-05-17");
console.log(aniversare.getDate());
```

```text
17
```

## O dată minus alta

Scazi o dată din alta și primești un număr: câte **milisecunde** sunt între ele. O milisecundă e o miime de secundă:

```js
const inceput = new Date("2031-05-14");
const sfarsit = new Date("2031-05-17");

console.log(sfarsit - inceput);
```

```text
259200000
```

E un număr mare, pentru că într-o zi sunt multe milisecunde: 1000 într-o secundă, 60 de secunde într-un minut, 60 de minute într-o oră, 24 de ore într-o zi. Înmulțește-le și împarte la rezultat:

```js
const oZi = 1000 * 60 * 60 * 24;
console.log((sfarsit - inceput) / oZi);
```

```text
3
```

Între 14 și 17 sunt trei zile.

## Numeri de acum

De **acum**, răspunsul nu e aproape niciodată un număr întreg. La 9:30 pe 14, ziua de 17 e la 2 zile și 14 ore și jumătate distanță:

```js
const zileRamase = (new Date("2031-05-17") - new Date()) / oZi;
console.log(zileRamase);
```

```text
2.6041666666666665
```

Ca să numeri ziua care a început deja ca o zi întreagă, rotunjește **în sus**, cu `Math.ceil`: 2.6 devine 3. „Peste 3 zile” e ce spun oamenii.

## Strică-l intenționat

Scade zilele lunii: `sfarsit.getDate() - inceput.getDate()`. De pe 14 pe 17, asta dă 3 și pare corect. Dar de pe 30 mai pe 2 iunie, dă 2 - 30 = -28. Zilele lunii o iau de la 1 în fiecare lună. Scade datele întregi, apoi împarte: milisecundelor nu le pasă de luni.

---

## Misiune: Zile până la lansare

**Ce vei vedea**: pe 14 mai 2031, cu lansarea pe 17 mai, cardul Next launch spune:

```text
Next launch
in 3 days
2031-05-17
```

Cardul Next launch spune „Friday”. Echipajul ar vrea să știe câte zile au mai rămas.

- Cardul Next launch primește un paragraf cu clasa `launch-date`, care ține data lansării: `2031-05-17`.
- Scriptul scrie în `.stat-value` al cardului câte zile au mai rămas până la data aceea, rotunjit în sus: 2 zile și câteva ore fac `in 3 days`.
- Cu o zi rămasă, spune `tomorrow`.
- Chiar în ziua aceea, spune `today`.
- Rândul din consolă pentru cardul Next launch arată și el textul nou, ca `Next launch: in 3 days`. Așa că zilele se scriu înainte ca cardurile să intre în obiectul lor.

O zi are `1000 * 60 * 60 * 24` milisecunde.
