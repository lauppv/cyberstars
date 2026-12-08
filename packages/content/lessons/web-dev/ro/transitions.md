Aprinde lumina într-un cinematograf după film. Nu sare de la întuneric la lumină puternică: crește încet, ca ochii tăi să aibă timp. O schimbare care durează o clipă pare mai blândă decât una care se întâmplă dintr-odată. Și CSS poate lăsa o schimbare să-și ia timpul.

## O schimbare dintr-odată

O regulă `:hover` schimbă un stil chiar în clipa în care ajunge mouse-ul:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .cutie {
    background-color: #1e3a5f;
    padding: 24px;
  }

  .cutie:hover {
    background-color: #e63946;
  }
  /* /show */
</style>
<p class="cutie">Arata spre mine</p>
```

Mută mouse-ul peste cutie: se face roșie dintr-odată și revine dintr-odată când pleci.

## `transition`

`transition` spune ce proprietate se schimbă încet și cât durează schimbarea, în secunde (`s`):

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .cutie {
    background-color: #1e3a5f;
    padding: 24px;
    transition: background-color 0.5s;
  }

  .cutie:hover {
    background-color: #e63946;
  }
  /* /show */
</style>
<p class="cutie">Arata spre mine</p>
```

Acum roșul vine în jumătate de secundă și pleacă la fel când iese mouse-ul. Browserul calculează fiecare culoare dintre ele.

Două lucruri de ținut minte:

- `transition` se pune pe elementul însuși, `.cutie`, nu pe `:hover`. Atunci contează în ambele sensuri: la intrare și la ieșire.
- `all` în locul unei proprietăți face orice schimbare lentă: `transition: all 0.5s`. Să numești proprietatea e mai clar și poți numi mai multe cu virgule: `transition: background-color 0.5s, color 0.5s`.

O tranziție bună e scurtă: între 0.2 și 0.5 secunde. Mai lungă, și pagina pare lentă.

## Nu orice se poate schimba încet

O culoare, o mărime sau o distanță are valori între ele, așa că se poate schimba încet. `display` n-are: un element se vede sau nu se vede. Nici o bordură care **apare** din nimic n-are valori între. Ca o bordură să vină încet, dă-i elementului o bordură de la început, `transparent`, și schimbă-i doar culoarea la hover.

## Strică-l intenționat

Pune `transition` în regula `:hover` în schimb. Mută mouse-ul pe cutie: roșul vine încet. Mută-l de pe ea: revine dintr-odată. Când pleacă mouse-ul, regula `:hover`, cu `transition`-ul ei, nu mai contează.

---

## Misiune: Carduri care se aprind

**Ce vei vedea**: mută mouse-ul peste un card. O bordură galbenă apare în jurul lui, nu dintr-odată. Mută mouse-ul de pe el și bordura dispare încet. În tema deschisă, bordura are culoarea de accent a temei deschise.

Pe pagina de bord, un card ar trebui să arate că mouse-ul e pe el, cu o bordură în culoarea de accent a site-ului, care vine încet.

- Cu mouse-ul peste el, fiecare card al paginii de bord primește o bordură de cel puțin 2 pixeli în culoarea de accent, `--accent`.
- Fără mouse, nu se vede nicio bordură.
- Bordura vine și pleacă încet, nu dintr-odată.
- Cardurile nu se mișcă și nu cresc când apare bordura.

O bordură `transparent` de la început e deja acolo și își ocupă locul.
