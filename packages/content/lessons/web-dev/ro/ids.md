În clasa ta, mulți oameni pot purta același tricou de echipă. Dar doar o singură persoană are numele tău în catalog. O clasă e ca tricoul: multe elemente o pot avea. Un **id** e ca un nume: un element, și doar unul, îl are.

I-ai dat deja lui Today on Board un id, `today`, ca un link să poată sări la el. CSS-ul poate folosi același nume.

## Stil pentru un id

În CSS, alegi un id cu un `#` în fața numelui lui, același `#` ca în linkul de salt:

```css preview
<style>
  /* show */
  #reguli {
    color: firebrick;
  }
  /* /show */
</style>
<h2>Membri</h2>
<h2 id="reguli">Regulile clubului</h2>
```

```html preview
<h2>Membri</h2>
<h2 id="reguli">Regulile clubului</h2>
```

Se schimbă doar elementul cu `id="reguli"`. E exact unul în pagină, așa că regula asta e pentru elementul ăla.

## Un id și o regulă pentru tag-ul lui

Acum să zicem că mai e și o regulă pentru orice `h2`:

```css preview
<style>
  /* show */
  h2 {
    color: teal;
  }

  #reguli {
    color: firebrick;
  }
  /* /show */
</style>
<h2>Membri</h2>
<h2 id="reguli">Regulile clubului</h2>
```

Regulile clubului e un `h2`, așa că prima regulă îl vrea teal. Are și id-ul, așa că a doua regulă îl vrea firebrick. Apare **firebrick**. O regulă pentru un element anume e mai puternică decât o regulă pentru toate elementele de felul lui. Vei învăța exact cum hotărăște browserul într-o lecție viitoare. Deocamdată: id-ul câștigă în fața tag-ului.

## Strică-l intenționat

Folosește un punct în loc de `#`:

```css preview
<style>
  /* show */
  .reguli {
    color: firebrick;
  }
  /* /show */
</style>
<h2>Membri</h2>
<h2 id="reguli">Regulile clubului</h2>
```

Un punct înseamnă o clasă, iar nimic nu are `class="reguli"`, așa că nu se schimbă nimic. `#` e pentru un id, iar punctul e pentru o clasă.

---

## Misiune: Ziua de azi iese în evidență

**Ce vei vedea**: Today on Board apare în culoarea lui, iar celelalte titluri de parte își păstrează culoarea.

Toate titlurile părților tale arată la fel. Oamenii caută cel mai des Today on Board, așa că ar trebui să fie diferit de celelalte.

- Titlul Today on Board, cu id-ul `today`, are o culoare pe care celelalte titluri de parte n-o au.
