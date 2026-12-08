Copiii primesc adesea lucruri de la părinți: culoarea ochilor, numele de familie. Le **moștenesc**. Și elementele de pe o pagină moștenesc. Ai folosit deja asta fără să știi: când i-ai dat lui `body` un font și o culoare a textului, fiecare element din el le-a luat.

## Ce se moștenește

Unele proprietăți trec de la un element la tot ce e în el, dacă ceva dinăuntru nu are regula lui:

```css preview
<style>
  /* show */
  .anunt {
    color: gold;
    font-family: Georgia, serif;
  }
  /* /show */
</style>
<div class="anunt">
  <h3>Diseara</h3>
  <p>Clubul se inchide la <strong>18:00</strong>.</p>
</div>
```

```html preview
<div class="anunt">
  <h3>Diseara</h3>
  <p>Clubul se inchide la <strong>18:00</strong>.</p>
</div>
```

Titlul, paragraful și `<strong>`-ul sunt toate aurii și în Georgia. Moștenesc de la `div`-ul din jurul lor.

Proprietățile textului se moștenesc: `color`, `font-family`, `font-size`, `font-style`, `line-height`, `text-align`, `letter-spacing`...

## Ce nu se moștenește

Proprietățile cutiei **nu** se moștenesc: `background-color`, `border`, `padding`, `margin`, `width`. Dacă s-ar moșteni, o bordură pe un `div` ar desena o bordură și în jurul fiecărui paragraf din el.

Un fundal pare că trece mai departe, dar nu trece. Copiii sunt de la sine transparenți, așa că fundalul părintelui se vede prin ei.

## Regulile proprii câștigă

Moștenirea e cea mai slabă regulă dintre toate. Orice regulă care alege elementul însuși, chiar și doar după tag, câștigă în fața a ce ar moșteni:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .anunt {
    color: gold;
  }

  p {
    color: white;
  }
  /* /show */
</style>
<div class="anunt">
  <h3>Diseara</h3>
  <p>Clubul se inchide la <strong>18:00</strong>.</p>
</div>
```

Paragraful din anunț e alb. Regula lui, `p`, câștigă în fața aurului pe care l-ar moșteni.

## Strică-l intenționat

Pune o bordură pe anunț. Doar anunțul primește una, nu și titlul și paragraful lui. Bordurile nu trec mai departe, și exact asta vrei.

---

## Misiune: Fontul tablei

**Ce vei vedea**: fiecare celulă din tabelul zborurilor, inclusiv antetele, e într-un font monospace. Restul paginii își păstrează fontul.

Tablele cu plecări din gări folosesc un font în care fiecare literă are aceeași lățime, ca orele să se alinieze.

- Tabelul zborurilor primește o listă de fonturi care se termină cu `monospace`, o singură dată, pe tabelul însuși.
- Fiecare celulă a tabelului, antete și date, îl ia de la tabel.
