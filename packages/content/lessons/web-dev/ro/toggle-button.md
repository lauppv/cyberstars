Gândește-te la un întrerupător. Apeși o dată și se aprinde lumina. Apeși din nou și se stinge. Același buton are două stări și ține minte în care e. Multe butoane de pe web merg așa: sunet oprit, mod întunecat, arată mai mult.

## `classList.toggle`

`toggle` adaugă o clasă dacă nu e acolo și o scoate dacă e:

```js
document.querySelector("#mod-intunecat").addEventListener("click", () => {
  document.querySelector("body").classList.toggle("intunecat");
});
```

Primul click: body primește `intunecat`. Al doilea click: o pierde. Al treilea click: o primește din nou. Un singur rând face comutarea, iar CSS-ul face restul:

```css preview
<style>
  /* show */
  .intunecat {
    background-color: black;
    color: white;
  }
  /* /show */
</style>
<body class="intunecat">
  <h1>Clubul de jocuri</h1>
  <p>Modul intunecat e pornit.</p>
</body>
```

`toggle` mai dă înapoi `true` când tocmai a adăugat clasa și `false` când tocmai a scos-o.

## Cum ascunzi cu o clasă

Ca să ascunzi niște elemente, pune o clasă pe ceva din jurul lor și lasă CSS-ul să le ascundă:

```css preview
<style>
  /* show */
  .ascunde-gata .gata {
    display: none;
  }
  /* /show */
</style>
<p>Toate treburile:</p>
<ul>
  <li class="gata">Rezerva sala</li>
  <li>Cumpara gustari</li>
  <li class="gata">Impacheteaza tablele</li>
</ul>
<p>Cu ascunde-gata:</p>
<ul class="ascunde-gata">
  <li class="gata">Rezerva sala</li>
  <li>Cumpara gustari</li>
  <li class="gata">Impacheteaza tablele</li>
</ul>
```

Când lista are `ascunde-gata`, elementele ei `.gata` sunt ascunse. Comută `ascunde-gata` și ele dispar și revin.

## Cum îi spui unui cititor de ecran

Un buton de comutare arată apăsat sau neapăsat, dar un cititor de ecran nu poate vedea asta. Atributul `aria-pressed` îi spune: `"true"` când butonul e apăsat și `"false"` când nu e.

```js
const pornit = document.querySelector("body").classList.toggle("intunecat");
buton.setAttribute("aria-pressed", pornit);
```

## Strică-l intenționat

Folosește `add` în loc de `toggle`. Primul click merge, dar al doilea nu face nimic, pentru că clasa e deja acolo. Un întrerupător are nevoie de `toggle`.

---

## Misiune: Ascunde anulatele

**Ce vei vedea**: deasupra tabelului zborurilor, un buton spune `Hide cancelled`. Un click ascunde zborul anulat, iar butonul spune `Show cancelled`. Un al doilea click aduce zborul înapoi, iar butonul spune din nou `Hide cancelled`.

Pe pasageri nu-i interesează zborurile anulate. Un buton le ascunde și le arată din nou.

- Adaugă un buton cu id-ul `hide-cancelled`, care spune `Hide cancelled`, cu `aria-pressed="false"`.
- Fiecare click comută clasa `hide-cancelled` pe tabelul zborurilor.
- Cât timp tabelul are clasa asta, rândurile anulate nu se văd.
- Atunci butonul spune `Show cancelled`, iar `aria-pressed`-ul lui e `true`.
- Un al doilea click pune tabelul și butonul înapoi cum erau.
