Un paragraf ia toată lățimea paginii, oricare i-ar fi textul. E în regulă pentru textul lung. Dar un card pentru o singură persoană, cât un ecran uriaș de lat, arată ca o firmă lungă. Uneori o cutie are nevoie de mărimea ei.

## `width` și `height`

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    width: 250px;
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

Fiecare cutie de membru are acum 250 de pixeli lățime, oricât de lată ar fi pagina. Textul ei trece pe rânduri noi ca să încapă.

`height` hotărăște cât de înaltă e o cutie:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .banner {
    background-color: #1e3a5f;
  }

  /* show */
  .banner {
    height: 120px;
  }
  /* /show */
</style>
<div class="banner">
  <h2>Bine ai venit la bord</h2>
</div>
<p>Statia face inconjurul Pamantului in 92 de minute.</p>
```

Ai grijă cu `height`. Cele mai multe cutii ar trebui să fie cât de înalt e ce țin, și fac asta singure. O înălțime fixă pe o cutie cu text iese de multe ori prost: scrii mai mult text și nu mai încape.

## Pixeli sau procente

`width` ia și `%`: o parte din spațiul în care stă cutia.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    width: 50%;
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

Asta e jumătate din spațiul din jurul ei, pe orice ecran. Pe un ecran lat, cutia e lată, iar pe un telefon e îngustă.

## Strică-l intenționat

Dă-i unei cutii cu text o înălțime mică:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    height: 30px;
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

Textul nu se micșorează. Iese sub cutie, peste ce vine după. Cutia are 30 de pixeli înălțime, cum ai cerut, dar textul nu încape în ea. Scoate înălțimea și cutia crește din nou ca să țină textul.

---

## Misiune: Mărimea cardului

**Ce vei vedea**: fiecare card de pe `crew.html` e mai îngust, cam cât o carte poștală, iar textul lui trece pe rânduri noi în el.

Cardurile tale sunt cât toată pagina de late. Un card pentru o singură persoană nu trebuie să fie atât de lat.

- Orice card are între 200 și 300 de pixeli lățime.
