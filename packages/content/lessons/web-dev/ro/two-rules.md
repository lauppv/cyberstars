Mama îți spune „ia puloverul albastru”. După cinci minute, zice „nu, ia-l pe cel roșu”. Pe care îl iei? Pe cel roșu: contează ultimul lucru pe care l-a spus.

CSS-ul face la fel când două reguli de același fel spun lucruri diferite despre același element.

## Câștigă regula de mai jos

Un element poate avea două clase, cu un spațiu între ele:

```html preview
<p class="sfat">Adu apa la fiecare partida.</p>
<p class="sfat nou">De saptamana asta ai voie cu gustari.</p>
```

Ambele paragrafe sunt sfaturi. Al doilea e și `nou`. Acum iată două reguli:

```css preview
<style>
  /* show */
  .sfat {
    color: darkgreen;
  }

  .nou {
    color: darkorange;
  }
  /* /show */
</style>
<p class="sfat">Adu apa la fiecare partida.</p>
<p class="sfat nou">De saptamana asta ai voie cu gustari.</p>
```

Al doilea paragraf are ambele clase, așa că ambele reguli vor să-i dea o culoare. O clasă contra unei clase e egalitate. Așa că browserul ia regula care vine **mai jos** în fișier. `.nou` e mai jos, deci câștigă portocaliul închis.

Primul paragraf nu e `nou`, așa că rămâne verde închis.

## Doar unde nu se înțeleg

Regula de mai jos câștigă doar la proprietățile pe care le pun amândouă regulile. Să zicem că `.sfat` are și `text-decoration: underline`, iar `.nou` nu spune nimic despre linii. Atunci sfatul nou își păstrează sublinierea de la `.sfat` și își ia culoarea de la `.nou`:

```css preview
<style>
  /* show */
  .sfat {
    color: darkgreen;
    text-decoration: underline;
  }

  .nou {
    color: darkorange;
  }
  /* /show */
</style>
<p class="sfat">Adu apa la fiecare partida.</p>
<p class="sfat nou">De saptamana asta ai voie cu gustari.</p>
```

## Strică-l intenționat

Schimbă ordinea celor două reguli în fișier:

```css preview
<style>
  /* show */
  .nou {
    color: darkorange;
  }

  .sfat {
    color: darkgreen;
  }
  /* /show */
</style>
<p class="sfat">Adu apa la fiecare partida.</p>
<p class="sfat nou">De saptamana asta ai voie cu gustari.</p>
```

Acum `.sfat` e mai jos, deci câștigă, iar sfatul nou e verde închis ca celelalte. Clasa e tot pe paragraf, dar regula ei pierde. Când o clasă pare să „nu facă nimic”, verifică dacă nu cumva o regulă de mai jos o schimbă la loc.

---

## Misiune: Un avertisment urgent

**Ce vei vedea**: avertismentul despre Hatch 3 apare în culoarea lui, iar avertismentul despre ecusoane își păstrează culoarea de avertisment.

Pagina ta are două avertismente. Cel despre Hatch 3 e urgent: oamenii trebuie să-l vadă primul.

- Avertismentul despre Hatch 3 are clasa `urgent` și o păstrează și pe `warning`.
- Un avertisment cu clasa `urgent` are o culoare pe care celelalte avertismente n-o au.
