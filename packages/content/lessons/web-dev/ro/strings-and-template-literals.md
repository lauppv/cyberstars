Pe ecusonul de la o petrecere, cineva îți scrie prenumele, un spațiu și numele: două bucăți de text puse laolaltă. Programele pun text laolaltă tot timpul: un salut și un nume, o etichetă și un număr.

## Stringuri

O bucată de text în JavaScript e un **string**. Îl scrii între ghilimele, duble sau simple:

```js
const prenume = "Ana";
const nume = 'Popescu';
```

Ambele feluri merg la fel. Doar începe și termină cu același fel.

## Lipirea cu `+`

`+` între două stringuri le lipește într-unul singur:

```js
const numeComplet = prenume + " " + nume;
console.log(numeComplet);
```

```text
Ana Popescu
```

Uită-te la `" "` din mijloc: un string în care e doar un spațiu. Fără el, ai obține `AnaPopescu`. JavaScript nu adaugă niciodată singur un spațiu.

La fel poți lipi o etichetă și o variabilă:

```js
console.log("Membru: " + numeComplet);
```

```text
Membru: Ana Popescu
```

## Stringuri și numere

`+` adună și numere. Atunci ce se întâmplă când le amesteci?

```js
console.log("Masa " + 4);
console.log(2 + 2);
console.log("2" + "2");
```

```text
Masa 4
4
22
```

Cu un string pe una dintre părți, `+` lipește: numărul devine text și se adaugă la sfârșit. Cu două numere, adună. `"2" + "2"` sunt două stringuri, așa că obții `22`, nu 4. Ai grijă la ghilimele.

## Strică-l intenționat

Uită spațiul:

```js
console.log("Membru:" + numeComplet);
```

```text
Membru:Ana Popescu
```

Cuvintele se ating. Spațiile apar doar unde le pui tu, între ghilimele.

---

## Misiune: Cineva nou la bord

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândul ăsta, pe lângă celelalte:

```text
New arrival: Lena Park
```

Sosește un nou membru al echipajului. Prenumele ei e `Lena` și numele e `Park`.

- În `crew.js`, prenumele și numele ei sunt păstrate sub două nume.
- Consola arată `New arrival: Lena Park`.
- Rândul ăsta e lipit din cele două nume, cu `+`.
