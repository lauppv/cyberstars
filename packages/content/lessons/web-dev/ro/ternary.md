„1 zboruri” sună greșit. La fel și „3 zbor”. Cuvântul se schimbă după număr: un zbor, două zboruri. E o alegere mică între două cuvinte, iar un `if` și un `else` întregi pentru ea par prea mult.

## `? :`

Operatorul **ternar** alege între două valori pe un singur rând:

```js
const numar = 1;
const cuvant = numar === 1 ? "zbor" : "zboruri";
console.log(`${numar} ${cuvant}`);
```

```text
1 zbor
```

Citește-l ca pe o întrebare: „e `numar` 1? Dacă da, `"zbor"`. Dacă nu, `"zboruri"`.”

- întrebarea vine prima, apoi `?`;
- apoi valoarea pentru `true`;
- apoi `:` și valoarea pentru `false`.

Totul **este** o valoare. Așa că poate sta oriunde poate sta o valoare, chiar și într-un template:

```js
console.log(`${numar} ${numar === 1 ? "zbor" : "zboruri"}`);
```

## Ternar sau `if`?

- Ca să alegi între două **valori**: un ternar. E scurt și clar.
- Ca să alegi între două **lucruri de făcut**, fiecare cu mai multe rânduri: `if` și `else`.

Dacă un ternar nu încape pe un rând sau are alte ternare în el, folosește `if`.

## Strică-l intenționat

Schimbă ordinea celor două valori:

```js
const cuvant = numar === 1 ? "zboruri" : "zbor";
```

„1 zboruri”, „3 zbor”: invers. Valoarea pentru `true` vine mereu imediat după `?`.

---

## Misiune: Câte anulate

**Ce vei vedea**: sub mesajul de la poartă, un paragraf spune:

```text
1 flight cancelled
```

Cu două zboruri anulate pe tablă, spune `2 flights cancelled`.

Pagina orarului spune câte zboruri sunt anulate, într-o engleză corectă.

- Sub `#gate-message`, adaugă un paragraf cu id-ul `flight-count`.
- Spune câte rânduri din corpul tabelului zborurilor au clasa `cancelled`.
- Apoi spune `flight` sau `flights`, după număr.
- Apoi spune ` cancelled`.
