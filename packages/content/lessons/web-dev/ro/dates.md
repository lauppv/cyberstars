Telefonul îți spune „Bună dimineața” când îl deschizi înainte de prânz și arată data de azi pe ecranul de blocare. Știe cât e ceasul. Și scriptul unei pagini poate ști, și poate folosi asta: să-l salute pe vizitator sau să marcheze ziua de azi într-un calendar.

## `new Date()`: acum

`new Date()` face o **dată**: o valoare care ține o zi și o oră, până la milisecundă (o miime de secundă). Fără nimic între paranteze, e chiar acum:

```js
const acum = new Date();
console.log(acum);
```

Consola arată ceva ca `Wed May 14 2031 09:30:00 GMT+0000`. Rulează-l din nou peste un minut și minutele s-au schimbat: e mereu momentul în care rulează rândul.

## Părțile unei date

O dată are metode care dau fiecare câte o parte a ei, ca număr:

```js
const acum = new Date();

console.log(acum.getFullYear());
console.log(acum.getMonth());
console.log(acum.getDate());
console.log(acum.getHours());
console.log(acum.getMinutes());
console.log(acum.getDay());
```

Miercuri, 14 mai 2031, la 9:30, arată:

```text
2031
4
14
9
30
3
```

Unele numără ciudat:

- `getMonth` numără lunile **de la 0**: ianuarie e 0, așa că mai e 4. Adună 1 ca să obții luna pe care ar spune-o un om.
- `getDate` e ziua din lună: 14. `getDay` e ziua din **săptămână**: 0 pentru duminică, 1 pentru luni, până la 6 pentru sâmbătă. Așa că miercuri e 3.
- `getHours` merge de la 0 la 23: 9 dimineața e 9, iar 9 seara e 21.

## Folosești ora

Un `if` pe oră dă o pagină care se schimbă în timpul zilei:

```html preview
<p id="salut"></p>
<script>
  const ora = new Date().getHours();
  const salut = document.querySelector("#salut");
  if (ora < 12) {
    salut.textContent = "Buna dimineata!";
  } else {
    salut.textContent = "Buna ziua!";
  }
</script>
```

În funcție de când citești asta, pagina spune una sau alta.

## O săptămână care începe lunea

`getDay` începe săptămâna duminica, la 0. O listă de zile care începe lunea are lunea la indexul 0 și duminica la indexul 6. Ca să treci de la una la alta, adună 6 și păstrează restul împărțirii la 7, cu `%`:

```text
Luni      getDay 1  →  (1 + 6) % 7 = 0
Miercuri  getDay 3  →  (3 + 6) % 7 = 2
Duminica  getDay 0  →  (0 + 6) % 7 = 6
```

## Strică-l intenționat

Folosește `getDate` acolo unde te gândești la `getDay`. Pe 14 ale lunii, `getDate` e 14, iar `(14 + 6) % 7` e 6: duminică, într-o miercuri. Nimic nu te avertizează, pentru că amândouă sunt numere. Apoi scrie `getMonth()` pentru mai: 4, nu 5. Când o dată e cu unu pe lângă, caută părțile care numără de la 0.

---

## Misiune: Bună dimineața, echipaj

**Ce vei vedea**: într-o miercuri la 9:30, sub primul rând al paginii de bord, scrie:

```text
Good morning, crew
```

Iar miercurea iese în evidență în săptămână, cu altă culoare.

Pagina de bord ar trebui să salute echipajul după momentul zilei și să arate ce zi a săptămânii e azi.

- Sub primul paragraf al paginii de bord, adaugă un paragraf cu id-ul `greeting`.
- Înainte de 12:00, spune `Good morning, crew`.
- De la 12:00 până înainte de 18:00, spune `Good afternoon, crew`.
- De la 18:00, spune `Good evening, crew`.
- Ziua de azi din săptămână primește clasa `today`, și doar ea.
- Arată altfel decât celelalte zile, prin fundal sau prin culoare.

`getDay` dă 0 într-o duminică, dar duminica e ultima zi a săptămânii tale.
