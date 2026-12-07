O cafenea cu un ospătar pentru fiecare masă are nevoie de un ospătar nou de fiecare dată când adaugă o masă. O cafenea cu un singur ospătar pentru toată sala are nevoie doar ca ospătarul ăla să vadă ce masă îl cheamă. Evenimentele pot merge ca a doua cafenea: un singur ascultător, pe părinte, pentru toate elementele din el.

## Un ascultător pe părinte

Un click pe un element urcă la lista lui, așa că un ascultător pe listă aude click-urile pe fiecare element. `event.target` spune pe care s-a dat click:

```html preview
<style>
  .gata {
    text-decoration: line-through;
  }
</style>
<ul id="sarcini">
  <li>Cumpara gustari</li>
  <li>Rezerva sala</li>
</ul>
<script>
  document.querySelector("#sarcini").addEventListener("click", (event) => {
    event.target.classList.toggle("gata");
  });
</script>
```

Dă click pe **Rezerva sala**: e tăiată cu o linie. Dă click din nou: linia a dispărut. Un singur ascultător face treaba pentru ambele sarcini. Asta se numește **delegarea evenimentelor** (în engleză, **event delegation**): lista face treaba pentru elementele ei.

## Elemente adăugate mai târziu

Ține minte: o listă din `querySelectorAll` e o fotografie de moment. Un ascultător adăugat pe fiecare element când se deschide pagina nu ajunge niciodată la un element adăugat mai târziu. Un ascultător pe părinte nu are problema asta: și click-urile elementului nou urcă la părinte.

```html preview
<style>
  .gata {
    text-decoration: line-through;
  }
</style>
<ul id="sarcini">
  <li>Cumpara gustari</li>
  <li>Rezerva sala</li>
</ul>
<button type="button" id="adauga">Adauga o sarcina</button>
<script>
  const sarcini = document.querySelector("#sarcini");

  sarcini.addEventListener("click", (event) => {
    event.target.classList.toggle("gata");
  });

  document.querySelector("#adauga").addEventListener("click", () => {
    const sarcina = document.createElement("li");
    sarcina.textContent = "Adu zarurile";
    sarcini.append(sarcina);
  });
</script>
```

Dă click pe **Adauga o sarcina**, apoi dă click pe **Adu zarurile**. Și ea e tăiată cu o linie, iar pentru ea nu s-a adăugat niciun rând în script.

## `closest`: de la ce s-a apăsat la element

Când un element are alte elemente în el, `event.target` poate fi unul dintre ele, nu elementul. `closest` găsește elementul. Se uită întâi la element, apoi la părintele lui, apoi la părintele părintelui și tot așa în sus. Dă înapoi primul care se potrivește cu selectorul. Când nu se potrivește niciunul, dă înapoi `null`.

```html preview
<style>
  #sarcini {
    background-color: lightyellow;
    padding-bottom: 24px;
  }

  .gata {
    text-decoration: line-through;
  }
</style>
<ul id="sarcini">
  <li><strong>Cumpara gustari</strong> pana vineri</li>
  <li><strong>Rezerva sala</strong> pentru sambata</li>
</ul>
<script>
  document.querySelector("#sarcini").addEventListener("click", (event) => {
    const sarcina = event.target.closest("li");
    if (sarcina) {
      sarcina.classList.toggle("gata");
    }
  });
</script>
```

Dă click pe **Rezerva sala**, cuvintele îngroșate: tot rândul e tăiat cu o linie. Click-ul a început pe `<strong>`, iar `closest("li")` a urcat la rândul lui. `if` e acolo pentru un click pe spațiul propriu al listei, spațiul galben de sub rânduri. Acolo nu se găsește niciun `li`, iar `sarcina` e `null`.

## Strică-l intenționat

Lasă deoparte `closest` și folosește ținta așa cum e:

```js
const sarcina = event.target;
```

Dă click pe cuvintele îngroșate: doar ele sunt tăiate, nu tot rândul lor, pentru că ținta e `<strong>`. Acum pune `closest` înapoi, dar lasă deoparte `if` și dă click pe spațiul galben de sub rânduri. Consola arată:

```text
TypeError: Cannot read properties of null (reading 'classList')
```

`closest` n-a găsit niciun `li`, așa că `sarcina` e `null`, iar `null` n-are `classList`. Verifică ce dă înapoi `closest` înainte să-l folosești.

---

## Misiune: Alege un card

**Ce vei vedea**: dă click pe titlul cardului ecluzei. Cardul primește un contur auriu, iar deasupra listei pagina spune `Next to read: The Airlock`. Dă click pe alt card și conturul se mută pe el.

Fiecare card din wiki are propriul ascultător. Un card pe care un script îl adaugă mai târziu în listă n-are niciunul, așa că un click pe el nu face nimic. Un singur ascultător pe listă poate face treaba pentru fiecare card, inclusiv pentru cele noi.

- Un singur ascultător, pe `.wiki-list`, alege cardul pe care s-a dat click, oriunde ar ajunge click-ul în el.
- Și un card pe care un script îl adaugă mai târziu în listă poate fi ales.
- Cardul ales primește clasa `picked`, și doar cardul ăla: alegerea altuia ia clasa de pe cel vechi.
- În `style.css`, `.picked` face un card ales să iasă în evidență față de celelalte, într-un fel ales de tine.
- `#picked` conține în continuare titlul cardului ales.
