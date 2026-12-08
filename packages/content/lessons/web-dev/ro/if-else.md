„Dacă e mai frig de 15 grade, iau un pulover. Dacă nu, ajunge un tricou.” Iei decizii de felul ăsta în fiecare zi, fără să te gândești. Și un program le poate lua: face un lucru **dacă** ceva e adevărat și alt lucru **altfel**.

## `if`

```js
const temperatura = 12;
if (temperatura < 15) {
  console.log("Ia un pulover");
}
```

```text
Ia un pulover
```

Întrebarea stă între parantezele de după `if`. Când răspunsul ei e `true`, rândurile dintre `{` și `}` rulează. Când e `false`, sunt sărite.

## `else`

`else` spune ce să faci când răspunsul e `false`:

```js
const temperatura = 20;
if (temperatura < 15) {
  console.log("Ia un pulover");
} else {
  console.log("Ajunge un tricou");
}
```

```text
Ajunge un tricou
```

Rulează exact unul dintre cele două blocuri: niciodată amândouă și niciodată niciunul.

## Pe pagină

Întrebarea poate veni din pagină, iar răspunsul se poate întoarce în ea:

```js
const deschis = document.querySelector("#deschis").textContent === "Da";
if (deschis) {
  document.querySelector("#nota").textContent = "Intra!";
} else {
  document.querySelector("#nota").textContent = "Ne vedem maine";
}
```

## Strică-l intenționat

Pune un `;` după paranteze:

```js
if (temperatura < 15); {
  console.log("Ia un pulover");
}
```

„Ia un pulover” apare chiar și la 30 de grade. `;` termină `if`-ul chiar acolo, fără nimic de făcut. Blocul de după el e acum doar un bloc care rulează mereu. Nu pune niciodată `;` între parantezele unui `if` și `{`-ul lui.

---

## Misiune: Acum la îmbarcare

**Ce vei vedea**: sub tabelul zborurilor, un paragraf spune:

```text
Now boarding: SL-101
```

Când primul zbor nu e la îmbarcare, spune `Nobody is boarding yet`.

Pagina orarului spune ce zbor e acum la îmbarcare.

- Sub tabelul zborurilor, adaugă un paragraf cu id-ul `boarding-now`.
- Dacă starea din primul rând e `Boarding`, paragraful spune `Now boarding: `, apoi codul zborului din rândul acela.
- Dacă nu, spune `Nobody is boarding yet`.
