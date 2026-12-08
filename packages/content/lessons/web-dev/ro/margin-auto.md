Pe un raft, împinge ultima carte până la capătul celălalt. Celelalte cărți rămân unde sunt, iar tot spațiul gol e acum între ele și ultima carte.

## `margin-left: auto`

Într-un container flex, un margin `auto` ia tot spațiul rămas pe partea lui. În stânga unui element, împinge elementul ăla până la capătul rândului. Bara de sus a unui magazin își ține numele și linkurile în stânga, iar coșul în dreapta de tot:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .bara a,
  .logo {
    color: #f0f4ff;
    padding: 8px;
    margin: 0;
  }

  .logo {
    font-weight: bold;
  }

  /* show */
  .bara {
    display: flex;
    align-items: center;
  }

  .cos {
    margin-left: auto;
  }
  /* /show */
</style>
<div class="bara">
  <p class="logo">Magazinul de palarii</p>
  <a href="#">Palarii</a>
  <a href="#">Sepci</a>
  <a href="#" class="cos">Cos</a>
</div>
```

Numele și cele două linkuri rămân împreună în stânga. Margin-ul coșului ia tot spațiul rămas, așa că coșul stă în dreapta de tot a barei.

La fel merge și în alte direcții. `margin-right: auto` pe un element împinge elementele de după el în dreapta de tot. Iar într-o coloană, `margin-top: auto` împinge un element până jos.

## Nu e același lucru cu `space-between`

`justify-content: space-between` întinde fiecare element pe rând:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .bara a,
  .logo {
    color: #f0f4ff;
    padding: 8px;
    margin: 0;
  }

  .logo {
    font-weight: bold;
  }

  /* show */
  .bara {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  /* /show */
</style>
<div class="bara">
  <p class="logo">Magazinul de palarii</p>
  <a href="#">Palarii</a>
  <a href="#">Sepci</a>
  <a href="#" class="cos">Cos</a>
</div>
```

Acum cele două linkuri se îndepărtează mult de nume și unul de altul. Un margin auto mută doar locul în care merge spațiul gol: pe o parte a unui singur element. Elementele de pe fiecare parte a lui rămân împreună.

## Strică-l intenționat

Dă-i margin-ul auto barei, nu coșului:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .bara a,
  .logo {
    color: #f0f4ff;
    padding: 8px;
    margin: 0;
  }

  .logo {
    font-weight: bold;
  }

  /* show */
  .bara {
    display: flex;
    align-items: center;
    margin-left: auto;
  }
  /* /show */
</style>
<div class="bara">
  <p class="logo">Magazinul de palarii</p>
  <a href="#">Palarii</a>
  <a href="#">Sepci</a>
  <a href="#" class="cos">Cos</a>
</div>
```

Nu se mișcă nimic. Bara ocupă deja toată lățimea paginii, așa că nu rămâne spațiu pentru margin-ul ei. Margin-ul auto se pune pe elementul care trebuie să se mute, pe partea unde trebuie să fie spațiul gol.

---

## Misiune: Meniul în dreapta de tot

**Ce vei vedea**: pe un calculator, fiecare pagină începe așa:

```text
Orbital Station 7                        Home  Crew  Schedule  Boarding  Wiki
```

În headerul tău, meniul vine imediat după numele stației, iar la capătul din dreapta al headerului rămâne spațiu gol.

- Pe un calculator, pe fiecare pagină, numele stației rămâne în stânga headerului.
- Meniul stă în dreapta de tot.
- Pe un telefon, headerul încape în continuare, cu numele pe un singur rând.
