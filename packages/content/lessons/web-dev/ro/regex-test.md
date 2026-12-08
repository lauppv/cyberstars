Într-un chat de grup, îi poți spune telefonului: „anunță-mă când scrie cineva numele meu”. Nu contează dacă scriu `Ana`, `ana` sau `ANA`. Telefonul caută un tipar, nu exact un singur text. JavaScript are un mic limbaj pentru tipare de felul ăsta.

## O expresie regulată

O **expresie regulată** (de multe ori i se spune **regex**) e un tipar pe care un text îl poate respecta sau nu. O scrii între două bare oblice, `/`, fără ghilimele:

```js
const pizza = /pizza/;
```

Tiparul ăsta înseamnă „literele `pizza`, una după alta, oriunde în text”.

## `test`

Un regex are o metodă, `test`, care primește un text și răspunde `true` sau `false`: se potrivește textul cu tiparul?

```js
console.log(/pizza/.test("Pizza dupa meci?"));
console.log(/pizza/.test("Vreau pizza"));
console.log(/pizza/.test("Un film diseara"));
```

```text
false
true
false
```

Primul e `false` din cauza lui `P` mare. Ca `includes`, un tipar compară literă cu literă.

## `i`: orice majuscule

O literă după ultima bară oblică schimbă felul în care merge tiparul. `i` le lasă pe majuscule și pe literele mici să se potrivească între ele:

```js
console.log(/pizza/i.test("Pizza dupa meci?"));
console.log(/pizza/i.test("PIZZA!"));
```

```text
true
true
```

Așa că `/pizza/i.test(mesaj)` face aceeași treabă ca `mesaj.toLowerCase().includes("pizza")`, mai pe scurt.

## Într-o pagină

Un antrenor citește mesajele echipei și vrea să vadă imediat care sunt despre meciul următor:

```html preview
<label for="mesaj">Mesaj</label>
<input id="mesaj" />
<p>Despre meci: <span id="meci">nu</span></p>
<script>
  const mesaj = document.querySelector("#mesaj");
  const meci = document.querySelector("#meci");

  mesaj.addEventListener("input", () => {
    if (/meci/i.test(mesaj.value)) {
      meci.textContent = "da";
    } else {
      meci.textContent = "nu";
    }
  });
</script>
```

Scrie `E Meciul la 5?`: pagina spune `Despre meci: da`. Șterge-l: `nu`.

Deocamdată, un tipar e doar litere fixe, iar `includes` ar putea face la fel. În lecția următoare, un tipar învață să spună lucruri ca „orice cifră” sau „exact patru”, iar acolo regex chiar te ajută.

## Strică-l intenționat

Testează căsuța, nu ce e în ea:

```js
if (/meci/i.test(mesaj)) {
```

Scrie `Meci azi`: pagina tot spune `nu`, fără nicio eroare. `test` transformă întâi ce primește într-un text, iar căsuța devine `[object HTMLInputElement]`, în care nu e niciun `meci`. Testează textul: `mesaj.value`.

---

## Misiune: Ajutor la poartă

**Ce vei vedea**: când se deschide pagina, tichetul spune `Help at the gate: no`. Scrie `I use a Wheelchair` în căsuța pentru note, iar el spune `Help at the gate: yes`.

Unii pasageri scriu în note că folosesc un scaun cu rotile. Echipajul de la poartă vrea să vadă asta pe tichet, ca să aibă ajutor pregătit.

- Pe tichet, un element cu id-ul `pass-help` spune `yes` cât timp notele conțin cuvântul `wheelchair`, cu orice majuscule.
- Altfel, spune `no`, pe măsură ce notele sunt scrise.
- Spune `no` când se deschide pagina și după ce Escape golește notele.
