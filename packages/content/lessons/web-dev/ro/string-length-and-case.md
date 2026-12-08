Când îți faci cont într-un joc, căsuța pentru numele de utilizator zice uneori „cel puțin 6 caractere”. Iar pe ecranele din aeroport, numele apar adesea cu majuscule: ANA POPESCU. În ambele cazuri, un program trebuie să știe ceva despre un string: cât e de lung sau cum arată cu majuscule.

## `.length`

Fiecare string știe câte caractere are:

```js
const nume = "Ana Popescu";
console.log(nume.length);
```

```text
11
```

Punctul înseamnă „lui”: `nume.length` e „lungimea lui `nume`”. Numără fiecare caracter, inclusiv spațiile: A, n, a, spațiu, P, o, p, e, s, c, u fac 11.

`length` e o **proprietate** a stringului: un fapt despre el. Nu are paranteze după el.

## `.toUpperCase()` și `.toLowerCase()`

```js
console.log(nume.toUpperCase());
console.log(nume.toLowerCase());
```

```text
ANA POPESCU
ana popescu
```

Astea sunt **metode**: lucruri pe care un string le poate **face**. O metodă are paranteze după nume, `()`, chiar dacă nu pui nimic în ele. Îți dau un string nou, cu majuscule sau cu litere mici. `nume` rămâne exact cum era.

## Strică-l intenționat

Uită parantezele:

```js
console.log(nume.toUpperCase);
```

```text
function toUpperCase()
```

Nu vezi ANA POPESCU. Consola arată metoda însăși, nu rezultatul ei. O metodă își face treaba doar cu `()`. Iar la `length` e invers: `nume.length()` e o eroare, pentru că nu poți apela o proprietate.

---

## Misiune: Ecuson și formular

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
Badge: LENA PARK
Letters in the name: 9
```

Lena Park are nevoie de un ecuson, cu numele scris cu majuscule. Iar formularul echipajului întreabă câte caractere are numele ei complet.

- Consola arată `Badge: LENA PARK`.
- Majusculele vin din numele ei complet, printr-o metodă. Nu le scrii tu.
- Consola arată `Letters in the name: 9`.
- 9 e numărat din numele ei complet.
