Pune o foaie de hârtie foarte subțire peste un desen. Tot vezi desenul, doar mai șters, ca și cum ar fi mai departe. Și culorile de pe ecran pot fi așa: puțin **transparente**.

## `rgb()`: același amestec, în numere

Știi că o culoare e un amestec de lumină roșie, verde și albastră. `rgb()` scrie amestecul ăsta cu numere simple, de la `0` (stins) la `255` (maxim):

```css preview
<style>
  /* show */
  h3 {
    color: rgb(0, 128, 96);
  }
  /* /show */
</style>
<h3>Sah</h3>
<p>Clubul nostru se intalneste vinerea.</p>
<p class="nota">Actualizat pe 3 mai.</p>
```

`rgb(0, 128, 96)` înseamnă: deloc roșu, verde pe jumătate și puțin albastru. E un verde-marin. E aceeași idee ca la o culoare hex, dar mai ușor de citit și de schimbat. Ca s-o faci puțin mai albastră, mărești ultimul număr.

- `rgb(0, 0, 0)` e negru, iar `rgb(255, 255, 255)` e alb;
- `rgb(255, 0, 0)` e roșu curat;
- `rgb(29, 78, 137)` e exact `#1d4e89`, albastrul stației.

## Un al patrulea număr: transparența

Adaugă un al patrulea număr, **alpha**, iar culoarea devine transparentă:

```css preview
<style>
  /* show */
  .nota {
    color: rgb(0, 0, 0, 0.5);
  }
  /* /show */
</style>
<h3>Sah</h3>
<p>Clubul nostru se intalneste vinerea.</p>
<p class="nota">Actualizat pe 3 mai.</p>
```

Alpha merge de la `0` la `1`:

- `1` e plin, ca și cum n-ar exista al patrulea număr;
- `0.5` e pe jumătate transparent: textul negru la 0.5 pe o pagină albă arată gri;
- `0` nu se vede deloc.

Textul transparent pare mai discret decât textul din jurul lui. E util pentru lucruri care contează mai puțin: o dată, o notiță pe margine, o adresă.

## Strică-l intenționat

Scrie alpha ca un număr mare, cum ar fi 50:

```css preview
<style>
  /* show */
  .nota {
    color: rgb(0, 0, 0, 50);
  }
  /* /show */
</style>
<h3>Sah</h3>
<p>Clubul nostru se intalneste vinerea.</p>
<p class="nota">Actualizat pe 3 mai.</p>
```

Orice număr peste 1 contează ca 1. Așa că textul e negru plin, nu pe jumătate transparent. Alpha e un număr de la 0 la 1 sau un procent cu `%`-ul lui: `50%`.

---

## Misiune: Detalii mai discrete

**Ce vei vedea**: Morning Shift și Night Shift în gri-ardezie, iar adresa într-un albastru mai șters decât titlurile părților.

Designerul tău a mai trimis două culori. Una e un gri-ardezie pentru titlurile turelor: `rgb(84, 104, 125)`. Cealaltă e pentru adresa stației: albastrul logo-ului, transparent la 70%.

- Titlurile turelor sunt `rgb(84, 104, 125)`.
- Paragraful cu adresa are clasa `address`.
- Textul adresei e albastrul logo-ului, `rgb(29, 78, 137)`, cu alpha `0.7`.
