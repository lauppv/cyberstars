Pe o pagină de ajutor, fiecare întrebare are lângă ea o săgeată mică. Dă click pe întrebare și răspunsul se deschide sub ea, iar săgeata se întoarce în jos. Încă un click și răspunsul se închide. O privire la săgeată îți spune dacă răspunsul e deschis. Un cititor de ecran nu poate vedea săgeata, așa că pagina trebuie să i-o spună în cuvinte.

## `aria-expanded`

`aria-expanded` se pune pe butonul care deschide și închide ceva. Spune `"true"` cât timp lucrul ăla se vede și `"false"` cât timp e ascuns. Un cititor de ecran spune atunci „Regulile clubului, buton, extins” sau „Regulile clubului, buton, restrâns”.

```html preview
<style>
  .inchis {
    display: none;
  }
</style>
<button type="button" id="buton-reguli" aria-expanded="false">Regulile clubului</button>
<ul id="reguli" class="inchis">
  <li>Vino la timp.</li>
  <li>Da mana cu adversarul dupa fiecare joc.</li>
</ul>
<script>
  const butonReguli = document.querySelector("#buton-reguli");
  const reguli = document.querySelector("#reguli");

  butonReguli.addEventListener("click", () => {
    const inchis = reguli.classList.toggle("inchis");
    butonReguli.setAttribute("aria-expanded", !inchis);
  });
</script>
```

Dă click pe **Regulile clubului**: regulile se deschid, iar butonul are acum `aria-expanded="true"`. Încă un click: se închid, iar el spune `"false"`. Pagina arată la fel ca fără atribut. Schimbarea e pentru ureche.

`toggle` dă înapoi `true` când tocmai a adăugat `inchis`, deci regulile sunt acum ascunse. `!inchis` e opusul: `false` când sunt ascunse, `true` când se văd. Exact asta trebuie să spună `aria-expanded`.

## Extins sau apăsat?

Te-ai întâlnit cu `aria-pressed` pe orarul zborurilor. Cele două sunt pentru butoane diferite:

- `aria-pressed` e pentru un comutator care rămâne pornit sau oprit, ca sunetul oprit sau Hide cancelled. Un cititor de ecran spune „apăsat” sau „neapăsat”.
- `aria-expanded` e pentru un buton care deschide ceva ce poți vedea apoi, ca un răspuns, o listă sau un meniu. Un cititor de ecran spune „extins” (deschis) sau „restrâns” (închis).

Un buton primește unul dintre ele, niciodată pe amândouă.

## Strică-l intenționat

Scrie `aria-expanded="false"` în HTML și nu-l schimba niciodată în script:

```js
butonReguli.addEventListener("click", () => {
  reguli.classList.toggle("inchis");
});
```

Regulile tot se deschid și se închid și nicăieri nu apare vreo eroare. Dar cititorul de ecran spune „restrâns” tot timpul, chiar și cât regulile sunt deschise. Un vizitator care nu vede ecranul aude un lucru greșit. De fiecare dată când scriptul deschide sau închide ceva, pune și `aria-expanded`.

---

## Misiune: Deschis sau închis?

**Ce vei vedea**: deschide orice pagină. Un cititor de ecran pe buton spune „Menu, buton, extins”, pentru că meniul se vede. Dă click pe buton: meniul se ascunde, iar cititorul de ecran spune „Menu, buton, restrâns”. Încă un click: „extins”.

Butonul tău Menu ascunde și arată meniul. Dar un cititor de ecran spune doar „Menu, buton”: nu-și poate da seama dacă meniul se vede.

- Când se deschide o pagină, meniul se vede, iar `#menu-button` are `aria-expanded="true"`.
- Fiecare click îl face `"false"` când meniul se ascunde.
- Revine la `"true"` când meniul se vede din nou, pe fiecare pagină.
- O pagină fără buton tot nu arată nicio eroare.

Butonul deschide un meniu, așa că e `aria-expanded`, nu `aria-pressed`.
