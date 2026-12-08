O sonerie nu face nimic până nu o apasă cineva. Atunci sună. Cele mai multe lucruri de pe o pagină web merg așa: nu se întâmplă nimic până nu face vizitatorul ceva, cum ar fi un click, o atingere sau o tastă. Atunci pagina reacționează.

## Un buton

Mai întâi ai nevoie de ceva pe care să dai click. HTML are un tag pentru asta:

```html preview
<button type="button" id="salut">Spune salut</button>
<p id="raspuns"></p>
```

Un buton singur nu face nimic când dai click pe el. `type="button"` spune că e un buton simplu. Vei cunoaște și alte feluri mai târziu, la formulare.

## `addEventListener`

Un click e un **eveniment**: ceva ce se întâmplă. Îi ceri unui element să-l asculte și spui ce să facă atunci când se întâmplă:

```js
const buton = document.querySelector("#salut");
const raspuns = document.querySelector("#raspuns");

buton.addEventListener("click", () => {
  raspuns.textContent = "Salut si tie!";
});
```

Citește-l ca pe o propoziție: „buton, ascultă un click și, când se întâmplă, fă asta”. `() => { ... }` e partea cu „fă asta”. E un mic bloc de rânduri care nu rulează acum, ci **mai târziu**, de fiecare dată când cineva dă click pe buton.

Când se deschide pagina, nu se întâmplă nimic. Dă click pe buton și paragraful spune „Salut si tie!”.

## Strică-l intenționat

Scrie greșit numele evenimentului:

```js
buton.addEventListener("clik", () => {
  raspuns.textContent = "Salut si tie!";
});
```

Nicio eroare și nu se întâmplă nimic la click. Acum butonul ascultă un eveniment numit „clik”, iar evenimentul ăsta nu se întâmplă niciodată. Numele evenimentelor trebuie să fie exacte: `"click"`.

---

## Misiune: Trezește echipajul

**Ce vei vedea**: sub rândul de stare, un buton spune `Wake the crew`. Dă click pe el și rândul de stare se schimbă în:

```text
The crew is awake
```

Alarma de dimineață a listei echipajului e un buton.

- `crew.html` are un buton cu id-ul `wake`.
- Butonul spune `Wake the crew`.
- Un click pe el scrie `The crew is awake` în rândul de stare, `#status`.
- Înainte de click, rândul de stare spune tot `Directory checked`.
