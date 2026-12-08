O propoziție lipită cu `+` devine repede încâlcită: `"Salut " + nume + ", ai " + numar + " mesaje noi"`. Atâtea ghilimele și plusuri și e ușor să uiți un spațiu. Există o cale mai curată: scrii propoziția o singură dată și lași găuri pentru valori.

## Template literals

Un **template literal** e un string scris între **backticks**, `` ` ``, nu între ghilimele. Tasta pentru backtick e de obicei sub Esc, în stânga lui 1.

În el, `${...}` e o gaură. Ce pui între acolade intră în text chiar acolo:

```js
const nume = "Ana";
const numar = 3;
console.log(`Salut ${nume}, ai ${numar} mesaje noi`);
```

```text
Salut Ana, ai 3 mesaje noi
```

Scrii propoziția așa cum ai spune-o, cu toate spațiile ei, iar valorile intră la locul lor.

## Orice în gaură

Gaura poate ține orice valoare, nu doar un nume: un număr sau chiar o mică adunare:

```js
console.log(`Jocul 'Sah' are ${16 + 16} de piese`);
```

```text
Jocul 'Sah' are 32 de piese
```

Uită-te la ghilimelele simple din jurul lui Sah. Între backticks, ghilimelele sunt doar niște caractere, așa că nu e nicio problemă.

## Strică-l intenționat

Folosește ghilimele normale, nu backticks:

```js
console.log("Salut ${nume}, ai ${numar} mesaje noi");
```

```text
Salut ${nume}, ai ${numar} mesaje noi
```

Găurile rămân găuri: doar backticks le umplu. Dacă vezi `${` în ce scrie scriptul tău, verifică-ți ghilimelele.

---

## Misiune: Un mesaj de bun venit

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândul ăsta, pe lângă celelalte:

```text
Welcome aboard, Lena Park! You are crew member 7.
```

Primește-o pe Lena Park mai frumos, cu o propoziție scrisă ca template.

- Consola arată `Welcome aboard, Lena Park! You are crew member 7.`
- Propoziția e un singur template literal.
- Prenumele, numele și numărul 7 intră fiecare printr-un `${...}`.
- Numărul 7 vine din numele lui.
