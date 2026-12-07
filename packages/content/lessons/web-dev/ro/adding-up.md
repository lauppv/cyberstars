La sfârșitul cumpărăturilor, casiera adună fiecare produs: 2 lei, plus 3, plus 1,50... Totalul începe de la 0 și crește cu fiecare produs. O buclă poate ține un total la fel.

## Un total care crește

```js
const preturi = [2, 3, 1.5];
let total = 0;
for (const pret of preturi) {
  total = total + pret;
}
console.log(total);
```

```text
6.5
```

E aceeași idee ca la construirea unui string, dar cu numere:

- `let total = 0`: începi de la **zero**, înainte de buclă;
- la fiecare tură, `total = total + pret`: adaugi produsul ăsta la ce ai până acum;
- după buclă, `total` e suma tuturor.

Tură cu tură: 0 + 2 = 2, apoi 2 + 3 = 5, apoi 5 + 1,5 = 6,5.

## De pe pagină

Numerele de pe pagină sunt text. Așa că fiecare trece prin `Number()` înainte să-l aduni:

```js
let total = 0;
for (const pret of document.querySelectorAll(".pret")) {
  total = total + Number(pret.textContent);
}
```

## Strică-l intenționat

Uită `Number()`:

```js
total = total + pret.textContent;
```

Cu prețurile 2, 3 și 1.5 pe pagină, totalul e `"0231.5"`... un string! `0 + "2"` lipește, nu adună. După asta, totul se lipește. Când un total arată ca un șir de cifre lipite, lipsește un `Number()`.

---

## Misiune: Orele de săptămâna asta

**Ce vei vedea**: fiecare card arată un rând ca `Hours this week: 12`. Sub carduri, pagina arată totalul. De exemplu:

```text
Crew hours this week: 61
```

Fiecare card al echipajului arată câte ore a lucrat omul acela săptămâna asta, iar pagina le adună pe toate.

- Fiecare card are un paragraf care spune `Hours this week: `.
- În paragraful acela, numărul stă într-un `span` cu clasa `worked`.
- Sub carduri, un paragraf cu id-ul `hours-total` spune `Crew hours this week: ` și suma orelor de pe toate cardurile.
- Suma e calculată din carduri. Dacă se schimbă orele de pe un card, se schimbă și totalul.
