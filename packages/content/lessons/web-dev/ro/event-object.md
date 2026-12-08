La un concurs de la televizor, fiecare jucător are o sonerie. Când sună o sonerie, prezentatorul trebuie să știe a cui a fost. Sunetul singur nu e de ajuns. Într-un script, o funcție poate asculta multe butoane și are nevoie să știe același lucru: pe care s-a dat click?

## Obiectul evenimentului

Când se întâmplă un eveniment, browserul notează niște fapte despre el într-un obiect, **obiectul evenimentului**, și i-l dă funcției tale. Ca să-l primești, dă-i funcției un parametru. Cei mai mulți îl numesc `event`:

```js
buton.addEventListener("click", (event) => {
  console.log(event.type);
});
```

Dă click pe buton, iar consola spune:

```text
click
```

`event.type` e numele evenimentului care s-a întâmplat. Obiectul ține mai multe fapte decât atât, iar unul dintre ele răspunde la întrebarea noastră.

## `event.target`: elementul pe care s-a întâmplat

`event.target` e elementul pe care s-a întâmplat evenimentul: butonul pe care s-a dat click. Aici, o singură funcție ascultă două butoane:

```html preview
<p>Cine a marcat?</p>
<button type="button" id="lei">Leii</button>
<button type="button" id="tigri">Tigrii</button>
<p id="ultimul-gol"></p>
<script>
  const ultimulGol = document.querySelector("#ultimul-gol");

  function gol(event) {
    ultimulGol.textContent = `Gol pentru echipa ${event.target.textContent}!`;
  }

  document.querySelector("#lei").addEventListener("click", gol);
  document.querySelector("#tigri").addEventListener("click", gol);
</script>
```

Dă click pe **Tigrii**, iar pagina spune:

```text
Gol pentru echipa Tigrii!
```

Dă click pe **Leii** și spune `Gol pentru echipa Leii!`. Scrii funcția o singură dată. La fiecare click, `event.target` e butonul pe care s-a dat click.

Uită-te la `addEventListener("click", gol)`. Îi dai numele funcției, fără paranteze, cum i-ai dat `esteMare` lui `filter`. Browserul apelează `gol` la fiecare click și îi dă obiectul evenimentului.

## O căsuță ca țintă

La butoanele rotunde și la căsuțele de bifat, ținta e căsuța pe care s-a dat click. Așa că `event.target.value` e `value`-ul ei:

```html preview
<p>Ce marime porti?</p>
<input type="radio" id="mica" name="marime" value="S" />
<label for="mica">Mica</label>
<input type="radio" id="medie" name="marime" value="M" />
<label for="medie">Medie</label>
<input type="radio" id="mare" name="marime" value="L" />
<label for="mare">Mare</label>
<p id="marime-aleasa"></p>
<script>
  const marimeAleasa = document.querySelector("#marime-aleasa");

  function arataMarimea(event) {
    marimeAleasa.textContent = `Marime: ${event.target.value}`;
  }

  for (const marime of document.querySelectorAll('[name="marime"]')) {
    marime.addEventListener("click", arataMarimea);
  }
</script>
```

Dă click pe **Medie**, iar pagina spune `Marime: M`. Un click pe o etichetă contează ca un click pe butonul ei rotund, așa că ținta e tot butonul rotund.

## Strică-l intenționat

Adaugă paranteze după numele funcției:

```js
document.querySelector("#lei").addEventListener("click", gol());
```

Imediat ce se deschide pagina, consola arată:

```text
TypeError: Cannot read properties of undefined (reading 'target')
```

Cu paranteze, `gol()` rulează pe loc, când se deschide pagina. N-a dat nimeni click, așa că nu există un obiect al evenimentului, iar `event` e `undefined`. Dă-i lui `addEventListener` numele funcției și lasă browserul s-o apeleze.

---

## Misiune: Ce loc?

**Ce vei vedea**: alege **On the aisle**, iar tichetul spune:

```text
Seat: aisle
```

Alege **By the window** și spune `Seat: window`.

Tichetul tău arată numele pasagerului. Acum ar trebui să arate și locul. Scrie o singură funcție pentru ambele locuri, care găsește locul pe care s-a dat click cu obiectul evenimentului.

- Pe tichet, un element cu id-ul `pass-seat` arată `value`-ul locului ales: `window` sau `aisle`, și doar atât.
- Se schimbă de fiecare dată când e ales alt loc.
- Butonul **Show my pass** arată în continuare numele.

Dă-i lui `addEventListener` numele funcției, fără paranteze.
