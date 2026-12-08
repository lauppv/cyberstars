Când pozele atârnă pe perete fără spațiu între ele, arată ca un singur tablou mare și încurcat. Lasă puțin perete gol între ele și fiecare stă singură. Peretele ăla gol e ultimul strat al cutiei: **margin**.

## `margin`

`margin` e spațiu **în afara** cutiei, între border-ul ei și elementul următor:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin: 24px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Acum sunt 24 de pixeli de spațiu gol în jurul fiecărei cutii de membru, pe fiecare parte. Două cutii, una sub alta, nu se mai ating.

Cele patru straturi, dinăuntru spre afară:

1. **conținutul**: textul sau poza în sine;
2. **padding**: spațiu înăuntru, cu fundalul cutiei;
3. **border**: rama;
4. **margin**: spațiu gol în afară. Mereu vezi prin el.

## Padding sau margin?

Amândouă fac spațiu, deci de care ai nevoie? Întreabă-te: ar trebui spațiul să aibă culoarea cutiei?

- Spațiu între text și marginea cutiei: **padding**, înăuntru, cu culoare.
- Spațiu între cutia asta și următoarea: **margin**, în afară, gol.

## Strică-l intenționat

Încearcă să depărtezi cardurile cu padding:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
  }

  /* show */
  .membru {
    padding: 40px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Cardurile se fac mai mari, cu mult albastru în jurul textului, dar tot se ating. Padding-ul e în cutie, așa că nu poate împinge niciodată două cutii una de alta.

---

## Misiune: Loc între carduri

**Ce vei vedea**: un gol clar între fiecare card și următorul, prin care vezi albastrul de noapte al paginii.

Cardurile echipajului tău au o ramă, dar stau lipite unul de altul.

- Sunt cel puțin 16 pixeli între fiecare card și următorul.
