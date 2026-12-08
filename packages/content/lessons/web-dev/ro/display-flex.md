Uită-te în partea de sus a aproape oricărui site. Numele site-ului e în stânga, iar meniul e pe același rând, lângă el. Paginile tale pun meniul sub nume. Asta pentru că `<p>` și `<nav>` sunt blocuri, iar un bloc ocupă un rând întreg doar pentru el. Un singur rând de CSS le poate pune unul lângă altul.

## `display: flex`

Dă-i unui element părinte `display: flex`, iar copiii lui stau unul lângă altul, pe un rând. Părintele e acum un **container flex**: o cutie care își aliniază copiii. Fiecare dintre copiii lui e un **element flex**.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .zi {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  /* show */
  .saptamana {
    display: flex;
  }
  /* /show */
</style>
<div class="saptamana">
  <p class="zi">Luni: fotbal</p>
  <p class="zi">Marti: sah</p>
  <p class="zi">Miercuri: muzica</p>
</div>
```

Cele trei zile ale unui club de la școală stau pe un rând, iar fiecare e lată doar cât cuvintele ei. Scoate `display: flex` și uită-te: fiecare zi ocupă din nou un rând întreg, una sub alta.

## Doar copiii

`display: flex` schimbă locul în care stau copiii direcți ai containerului. Ce e în fiecare copil rămâne cum era:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .zi {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  /* show */
  .saptamana {
    display: flex;
  }
  /* /show */
</style>
<div class="saptamana">
  <div class="zi">
    <h3>Luni</h3>
    <p>Fotbal la 16:00</p>
  </div>
  <div class="zi">
    <h3>Marti</h3>
    <p>Sah la 15:30</p>
  </div>
</div>
```

Cele două zile stau una lângă alta, pentru că sunt copiii lui `.saptamana`. În fiecare zi, titlul e tot deasupra rândului lui de text. Ăia sunt copiii lui `.zi`, iar `.zi` nu e un container flex.

## Strică-l intenționat

Dă-le `display: flex` zilelor, nu părintelui lor:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .zi {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  /* show */
  .zi {
    display: flex;
  }
  /* /show */
</style>
<div class="saptamana">
  <div class="zi">
    <h3>Luni</h3>
    <p>Fotbal la 16:00</p>
  </div>
  <div class="zi">
    <h3>Marti</h3>
    <p>Sah la 15:30</p>
  </div>
</div>
```

Zilele sunt din nou una sub alta. Dar în fiecare zi, titlul și textul lui stau acum unul lângă altul. Flex aliniază copiii elementului căruia i-l dai. Ca să pui zilele pe un rând, dă-i-l părintelui lor.

---

## Misiune: Headerul pe un rând

**Ce vei vedea**: în partea de sus a fiecărei pagini, numele și meniul împart un rând:

```text
Orbital Station 7  Home  Crew  Schedule  Boarding  Wiki
```

Fiecare pagină a site-ului tău începe cu headerul ei: numele stației și meniul sub el.

- Pe fiecare pagină, numele stației și meniul principal stau unul lângă altul în header.
- Restul fiecărei pagini rămâne cum era.
- Pe pagina principală, meniul „On this page” are în continuare linkurile la mijloc.
- Nici pe un telefon nu iese nimic în lateral.

Numele și meniul sunt copiii headerului.
