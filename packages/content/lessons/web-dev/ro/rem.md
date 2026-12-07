Unii oameni nu citesc ușor textul mic. Așa că își setează telefonul sau browserul să arate tot textul mai mare. Bunicii fac des asta. O pagină bună crește odată cu setarea asta. O pagină cu toate mărimile în pixeli nu crește: 18 pixeli rămân 18 pixeli, orice ar fi cerut vizitatorul.

## `rem`

`rem` e o mărime care urmează setarea vizitatorului. `1rem` înseamnă „mărimea obișnuită a textului în browserul ăsta”:

- pentru cei mai mulți oameni, asta înseamnă 16 pixeli, deci `1rem` are 16 pixeli;
- pentru cineva care a ales „text mare”, poate fi 20 sau 24 de pixeli, iar atunci `1rem` are mărimea aia.

Celelalte mărimi sunt de un anumit număr de ori mărimea asta:

```css preview
<style>
  /* show */
  p {
    font-size: 1.125rem;
  }

  h1 {
    font-size: 2.5rem;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Cu setarea obișnuită de 16 pixeli:

- paragrafele au 16 × 1,125 = **18 pixeli**;
- titlul are 16 × 2,5 = **40 de pixeli**.

E exact ce aveai înainte. Dar pentru cineva cu setarea de 24 de pixeli, paragrafele au 27 de pixeli, iar titlul 60. Pagina își păstrează proporțiile: totul crește împreună.

## Pixeli sau rem?

Pentru **mărimile textului**, folosește `rem`. Așa pagina îi dă fiecărui vizitator de ce are nevoie.

Pixelii sunt în continuare buni pentru lucruri mici care nu trebuie să crească odată cu textul, cum ar fi o linie subțire sau lățimea unei poze.

Ca să transformi o mărime din pixeli în rem, împarte-o la 16: 40 de pixeli înseamnă 40 ÷ 16 = `2.5rem`.

## Strică-l intenționat

Scrie o mărime în rem, dar uită să împarți:

```css preview
<style>
  /* show */
  p {
    font-size: 18rem;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Asta e de 18 ori mărimea obișnuită. Fiecare literă are aproape 300 de pixeli înălțime, iar un cuvânt umple ecranul. `rem` numără în „mărimi obișnuite de text”, nu în pixeli.

---

## Misiune: Text care crește

**Ce vei vedea**: cu setarea obișnuită a browserului, pagina arată ca acum. Cu o setare mai mare, tot textul ei crește.

Mărimile tale sunt în pixeli. Unii vizitatori își setează browserul să arate textul mai mare, iar pagina ta nu-i urmează.

- Orice paragraf are între `1rem` și `1.25rem`.
- Cel mai mare titlu are cel puțin `2rem`.
- Ambele mărimi sunt scrise în `rem`, ca să urmeze setarea vizitatorului.
