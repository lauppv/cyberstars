Un prieten te întreabă: „Ai adus ceva?” Rucsacul tău e gol, așa că răspunsul e nu. Nu trebuie să spui „rucsacul meu are zero lucruri”: un rucsac gol înseamnă deja nu. JavaScript gândește la fel despre un text gol.

## Un `if` fără comparație

Până acum, fiecare `if` avea o întrebare care dă `true` sau `false`, ca `nume === ""`. Dar îi poți da lui `if` orice valoare. Atunci JavaScript hotărăște dacă ea contează ca adevărată sau ca falsă:

```js
const porecla = "";
if (porecla) {
  console.log(`Salut, ${porecla}!`);
} else {
  console.log("Cine esti?");
}
```

```text
Cine esti?
```

Un text gol contează ca fals. Schimbă primul rând în `const porecla = "Racheta";`:

```text
Salut, Racheta!
```

Un text care are ceva în el contează ca adevărat.

## Falsy și truthy

O valoare care contează ca falsă e **falsy**. Sunt doar câteva:

- `false`
- `0`
- `""`, un text gol
- `null`, `undefined` și `NaN`

Orice altă valoare e **truthy**: contează ca adevărată. Asta include `"0"` și `" "`, un text cu un singur spațiu, pentru că nu sunt goale.

## Într-o pagină

`.value` al unei căsuțe e `""` cât timp căsuța e goală. Așa că `if (casuta.value)` întreabă „a scris vizitatorul ceva?”:

```html preview
<label for="porecla">Porecla</label>
<input id="porecla" />
<p>Ecusonul tau: <span id="ecuson">Inca nu ai porecla</span></p>
<script>
  const porecla = document.querySelector("#porecla");
  const ecuson = document.querySelector("#ecuson");

  porecla.addEventListener("input", () => {
    if (porecla.value) {
      ecuson.textContent = porecla.value;
    } else {
      ecuson.textContent = "Inca nu ai porecla";
    }
  });
</script>
```

Scrie `Racheta`: ecusonul spune `Racheta`. Șterge tot: revine `Inca nu ai porecla`.

Ai grijă: scrie `if (porecla)`, fără `.value`, și întrebi despre căsuța însăși. Un element e un obiect, iar orice obiect e truthy, fie că e căsuța goală, fie că nu.

## Strică-l intenționat

Scrie un singur `=` în loc de o comparație:

```js
porecla.addEventListener("input", () => {
  const scris = porecla.value;
  if (scris = "") {
    ecuson.textContent = "Inca nu ai porecla";
  } else {
    ecuson.textContent = scris;
  }
});
```

Scrie o literă, iar consola spune:

```text
TypeError: Assignment to constant variable.
```

Un singur `=` nu compară. Încearcă să pună `""` în `scris`, iar un `const` nu se poate schimba. Compară cu `===` sau folosește doar valoarea, cu cele două părți ale lui `if` invers: `if (scris)`.

---

## Misiune: Încă niciun nume

**Ce vei vedea**: când se deschide pagina, tichetul spune `Passenger: No name yet`. Scrie `Ida Moreau`, iar el spune `Passenger: Ida Moreau`. Șterge numele și revine `No name yet`.

Când se deschide pagina, tichetul tău spune `Passenger:` și nimic după. Pare stricat.

- Cât timp căsuța pentru nume e goală, `#pass-name` spune `No name yet`.
- Asta e valabil când se deschide pagina și după ce numele e șters.
- Cât timp în căsuță e un nume, `#pass-name` îl arată, pe măsură ce e scris.

Căsuța însăși e mereu truthy. `.value` al ei e cel care poate fi gol.
