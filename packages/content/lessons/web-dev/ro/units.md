Când tipărești un proiect pentru școală, alegi o mărime pentru titlu și una pentru text: mare pentru titlu, mai mică pentru rest. Pe ecran, mărimile le măsori într-o unitate a lui: **pixelul**.

## Pixeli

Uită-te foarte de aproape la un ecran și vei vedea că e făcut din puncte mititele de lumină. Fiecare punct e un **pixel**. În CSS, un pixel îl scrii `px`: `16px` înseamnă 16 pixeli.

Ai întâlnit pixelii la `width` și `height` ale pozei. În CSS, scrii mereu `px` după număr.

## `font-size`

`font-size` hotărăște cât de mare e textul:

```css preview
<style>
  /* show */
  p {
    font-size: 18px;
  }

  h1 {
    font-size: 40px;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Textul obișnuit al browserului are `16px`. Cu CSS-ul ăsta, paragrafele sunt puțin mai mari decât de obicei, iar cel mai mare titlu are 40 de pixeli înălțime.

Titlurile au deja mărimile lor din stilurile browserului: un `h1` are de obicei 32 de pixeli. `font-size` o înlocuiește cu valoarea ta.

Mai mare nu e mereu mai bine. Textul între 16 și 20 de pixeli se citește ușor pe cele mai multe ecrane. Titlurile ar trebui să fie clar mai mari decât textul, ca ochiul să le găsească primele.

## Strică-l intenționat

Lasă deoparte unitatea:

```css preview
<style>
  /* show */
  p {
    font-size: 18;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<p>Le tinem in dulapul de langa fereastra.</p>
```

`18` ce? Pixeli? Altceva? CSS-ul nu ghicește. Aruncă declarația, iar paragrafele își păstrează mărimea. O mărime are nevoie mereu de unitatea ei. Doar `0` se poate scrie fără, pentru că 0 din orice e nimic.

---

## Misiune: Mărimi

**Ce vei vedea**: cel mai mare titlu clar mai mare decât înainte, iar paragrafele puțin mai mari decât textul obișnuit al browserului.

Fă pagina stației mai ușor de citit, iar titlul ei mai mare și mai puternic.

- Cel mai mare titlu are cel puțin 40 de pixeli înălțime.
- Textul fiecărui paragraf are între 17 și 20 de pixeli.
