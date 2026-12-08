Uită-te la un formular de hârtie de la școală sau de la doctor. Fiecare întrebare e pe rândul ei, cu locul pentru răspuns chiar dedesubt. Ochiul tău merge drept în jos pe pagină. Până acum, formularul tău a făcut asta cu `<br />`. Dar o trecere la rând e pentru text, ca rândurile unei adrese. Unde stau lucrurile pe pagină e treaba CSS-ului.

## Fără `<br />`

O etichetă stă într-un rând, ca un cuvânt. La fel și o căsuță. Fără `<br />`, toate stau pe un singur rând:

```html preview
<label for="prenume">Prenume</label>
<input id="prenume" />
<label for="nume">Nume</label>
<input id="nume" />
```

Totul e pe un rând, până nu mai e loc. Se citește greu.

## O etichetă pe rândul ei

Ai cunoscut `display: block` în lecția despre display: un bloc ocupă un rând numai al lui. Dă-l etichetelor:

```css preview
<style>
  /* show */
  label {
    display: block;
  }
  /* /show */
</style>
<label for="prenume">Prenume</label>
<input id="prenume" />
<label for="nume">Nume</label>
<input id="nume" />
```

Acum fiecare etichetă are rândul ei. Căsuța ei merge pe rândul următor, iar următoarea etichetă, tot un bloc, începe un rând nou sub căsuță. O căsuță pe fiecare rând și niciun `<br />`.

## O căsuță pentru un text mai lung

Un buton de după un `textarea` stă lângă el, pe același rând:

```css preview
<style>
  label {
    display: block;
  }

  /* show */
  textarea {
    display: block;
  }
  /* /show */
</style>
<label for="mesaj">Mesajul tau</label>
<textarea id="mesaj" rows="3"></textarea>
<button>Trimite</button>
```

Cu regula, butonul trece sub căsuță. Scoate regula și uită-te: butonul urcă, în dreapta căsuței.

## Variantele rămân una lângă alta

Un buton rotund și eticheta lui merg împreună, pe un rând. Dar `label { display: block; }` alege fiecare etichetă, și pe ale lor:

```css preview
<style>
  /* show */
  label {
    display: block;
  }
  /* /show */
</style>
<p>Marimea ta</p>
<input type="radio" id="mica" name="marime" value="S" />
<label for="mica">Mica</label>
<input type="radio" id="mare" name="marime" value="L" />
<label for="mare">Mare</label>
```

Fiecare etichetă cade sub butonul ei rotund, singură pe rândul ei. Care buton e Mica? Greu de spus. O etichetă de imediat după un buton rotund trebuie să rămână inline:

```css preview
<style>
  /* show */
  label {
    display: block;
  }

  input[type="radio"] + label {
    display: inline;
  }
  /* /show */
</style>
<p>Marimea ta</p>
<input type="radio" id="mica" name="marime" value="S" />
<label for="mica">Mica</label>
<input type="radio" id="mare" name="marime" value="L" />
<label for="mare">Mare</label>
```

`input[type="radio"] + label` înseamnă „o etichetă de imediat după un buton rotund”: un selector de atribut și `+`, din partea 3. E mai specific decât `label`, așa că el câștigă. Acum variantele stau una lângă alta, fiecare lângă eticheta ei.

## Strică-l intenționat

Păstrează `<br />` și adaugă CSS-ul:

```css preview
<style>
  /* show */
  label {
    display: block;
  }
  /* /show */
</style>
<label for="prenume">Prenume</label><br />
<input id="prenume" /><br />
<label for="nume">Nume</label><br />
<input id="nume" />
```

Între fiecare etichetă și căsuța ei apare un rând gol. Eticheta își termină deja rândul, așa că `<br />` de după ea face un al doilea rând, gol. Când CSS-ul face treaba, `<br />` trebuie să plece.

---

## Misiune: O întrebare pe rând

**Ce vei vedea**: pagina arată aproape la fel. Fiecare etichetă e pe rândul ei, cu căsuța chiar dedesubt. Fiecare loc și fiecare extra stă lângă eticheta lui, iar cele două butoane sunt sub căsuța pentru note. Variantele unui grup pot sta acum pe un singur rând. Formularul nu mai are niciun `<br />`.

Formularul tău de rezervare pune fiecare etichetă deasupra căsuței ei cu `<br />`. Dă-i treaba asta CSS-ului.

- Fiecare etichetă a unei căsuțe e pe rândul ei, cu căsuța chiar dedesubt.
- Următoarea etichetă începe sub căsuța aceea. Și în grupul persoanei de contact.
- Fiecare buton rotund și fiecare căsuță de bifat rămâne pe același rând cu eticheta lui.
- Butoanele sunt sub căsuța pentru note.
- Formularul nu are niciun `<br />`: CSS-ul face treaba.

Când fiecare etichetă e un bloc, uită-te la locuri și la extra.
