Într-o carte, când vorbește cineva, cuvintele lui stau între ghilimele: Ana a zis: "Citesc 'Ion'." Acum încearcă să pui toată propoziția asta într-un string JavaScript. Stringul începe și se termină cu ghilimele... și are ghilimele în el. Care ghilimea termină stringul?

## Problema

```js
console.log("Ana a zis: "Citesc 'Ion'."");
```

JavaScript citește `"Ana a zis: "` ca pe tot stringul, pentru că al doilea `"` îl închide. Apoi găsește `Citesc` în afara oricărui string. Nu-l înțelege, așa că se oprește cu un `SyntaxError`.

## Folosește celălalt fel de ghilimele

Un string între ghilimele duble poate ține ghilimele simple, și invers:

```js
console.log("Cartea 'Ion' e lunga");
console.log('Ana a zis: "Salut"');
```

```text
Cartea 'Ion' e lunga
Ana a zis: "Salut"
```

Ghilimelele dinăuntru sunt doar niște caractere, cât timp nu sunt de felul care a început stringul.

## Ambele feluri deodată: backticks

Ana a zis: "Citesc 'Ion'." are ambele feluri. Un template literal, între backticks, le poate ține pe amândouă:

```js
console.log(`Ana a zis: "Citesc 'Ion'."`);
```

```text
Ana a zis: "Citesc 'Ion'."
```

## Sau pune un backslash

Un backslash, `\`, în fața unei ghilimele înseamnă „asta e doar un caracter, nu termină stringul”. Asta se numește **escaping**:

```js
console.log("Ana a zis: \"Citesc 'Ion'.\"");
```

Rezultatul e același. Backslash-ul nu apare. E util, dar backticks se citesc mai ușor.

## Strică-l intenționat

Pune ghilimele simple într-un string cu ghilimele simple:

```js
console.log('Cartea 'Ion' e lunga');
```

Primești un `SyntaxError`: `'` dinaintea lui Ion termină stringul prea devreme. Folosește în schimb ghilimele duble sau backticks.

---

## Misiune: Lena salută

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândul ăsta, pe lângă celelalte:

```text
Lena says: "Hi everyone, I'm so happy to be here!"
```

Lena Park trimite un mesaj întregului echipaj, iar lista îl scrie în consolă, cuvânt cu cuvânt.

- Consola arată exact rândul acela, cu ambele feluri de ghilimele.
- Consola nu arată nicio eroare.
