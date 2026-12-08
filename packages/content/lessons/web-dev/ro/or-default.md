În multe jocuri poți lăsa goală căsuța pentru nume, iar jocul îți spune „Player 1”. Numele tău, dacă ai dat unul, sau „Player 1”, dacă n-ai dat. O **valoare implicită**, cea folosită când nu s-a dat nimic, e atât de des întâlnită încât JavaScript are un fel scurt de a o scrie.

## `||` dă înapoi o valoare

Îl știi pe `||` ca „sau” între două întrebări. Face mai mult decât să răspundă `true` sau `false`: dă înapoi una dintre cele două părți ale lui. Dacă partea din stânga e truthy, dă înapoi partea din stânga. Dacă nu, dă înapoi partea din dreapta:

```js
const porecla = "";
const afisat = porecla || "Jucatorul 1";
console.log(afisat);
```

```text
Jucatorul 1
```

`porecla` e un text gol, care e falsy, așa că `||` dă înapoi partea din dreapta. Schimbă primul rând în `const porecla = "Racheta";`:

```text
Racheta
```

`"Racheta"` e truthy, așa că `||` se oprește acolo și îl dă înapoi.

## Un rând în loc de cinci

În lecția trecută, ecusonul avea nevoie de un `if` și de un `else`. Cu `||`, un singur rând face treaba:

```html preview
<label for="porecla">Porecla</label>
<input id="porecla" />
<p>Ecusonul tau: <span id="ecuson">Jucatorul 1</span></p>
<script>
  const porecla = document.querySelector("#porecla");
  const ecuson = document.querySelector("#ecuson");

  porecla.addEventListener("input", () => {
    ecuson.textContent = porecla.value || "Jucatorul 1";
  });
</script>
```

Scrie `Racheta`: ecusonul spune `Racheta`. Șterge tot: `Jucatorul 1`.

Ai grijă la numere: și `0` e falsy. `scor || 10` dă `10` când scorul e `0`, chiar dacă `0` era scorul adevărat.

## Strică-l intenționat

Schimbă între ele cele două părți:

```js
ecuson.textContent = "Jucatorul 1" || porecla.value;
```

Scrie `Racheta`: ecusonul tot spune `Jucatorul 1`. `"Jucatorul 1"` e truthy, așa că `||` îl dă înapoi imediat și nici nu se uită la partea din dreapta. Valoarea pe care o vrei întâi merge prima, iar valoarea implicită merge ultima.

---

## Misiune: Ceva note?

**Ce vei vedea**: când se deschide pagina, tichetul spune `Notes: No notes`. Scrie `Vegan meal` în căsuța pentru note, iar el spune `Notes: Vegan meal`. Apasă Escape în căsuța pentru note și revine `No notes`.

Tichetul arată numele, zborul, locul și masa, dar nu și notele pentru echipaj.

- Pe tichet, un element cu id-ul `pass-notes` arată notele pe măsură ce sunt scrise.
- Fără note, spune `No notes`: când se deschide pagina, după ce notele sunt șterse și după Escape.
- Numărătorul de sub căsuța pentru note merge în continuare.

Valoarea pe care o vrei întâi merge prima.
