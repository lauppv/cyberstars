Pe multe site-uri de magazine, un mic buton Ajutor așteaptă în colțul din dreapta jos al ecranului. Derulează lista lungă de pantofi și e tot acolo, în același colț. Pagina se mișcă, dar butonul nu.

## `position: fixed`

`position: fixed` scoate un element din locul lui, ca `position: absolute`. Dar măsoară de la **fereastră**, partea din pagină pe care o vezi, nu de la o cutie. Când pagina se derulează, el rămâne unde e în fereastră.

```css preview scroll
<style>
  .ajutor {
    background-color: seagreen;
    color: white;
    padding: 4px 10px;
    border-radius: 8px;
  }
  /* show */
  .ajutor {
    position: fixed;
    bottom: 8px;
    right: 8px;
  }
  /* /show */
</style>
<h1>Pantofi</h1>
<p>Adidasi rosii de alergare: 300 de lei</p>
<p>Ghete albastre: 420 de lei</p>
<p>Tenisi albi: 220 de lei</p>
<p>Pantofi negri de scoala: 250 de lei</p>
<p>Cizme verzi de ploaie: 150 de lei</p>
<p>Sandale maro: 120 de lei</p>
<p>Pantofi gri de plimbare: 350 de lei</p>
<p>Balerini roz: 170 de lei</p>
<a class="ajutor" href="ajutor.html">Ajutor</a>
```

Derulează pagina în cadru. Pantofii urcă și dispar, dar Ajutor rămâne în colțul din dreapta jos, la 8 pixeli de partea de jos și la 8 pixeli de dreapta ferestrei.

## Înapoi sus

O pagină lungă are nevoie de un drum rapid înapoi sus. Un link către `#top` îl duce pe cititor chiar în partea de sus a paginii. Niciun element nu are nevoie de id-ul `top`: browserul îl știe singur pe ăsta.

```css preview scroll
<style>
  .ajutor {
    background-color: seagreen;
    color: white;
    padding: 4px 10px;
    border-radius: 8px;
  }
  /* show */
  .ajutor {
    position: fixed;
    bottom: 8px;
    right: 8px;
  }
  /* /show */
</style>
<h1>Pantofi</h1>
<p>Adidasi rosii de alergare: 300 de lei</p>
<p>Ghete albastre: 420 de lei</p>
<p>Tenisi albi: 220 de lei</p>
<p>Pantofi negri de scoala: 250 de lei</p>
<p>Cizme verzi de ploaie: 150 de lei</p>
<p>Sandale maro: 120 de lei</p>
<p>Pantofi gri de plimbare: 350 de lei</p>
<p>Balerini roz: 170 de lei</p>
<a class="ajutor" href="#top">Inapoi sus</a>
```

Derulează în jos, apoi apasă **Inapoi sus**: pagina sare înapoi la titlul Pantofi.

## Strică-l intenționat

Scoate `bottom` și `right`:

```css preview scroll
<style>
  .ajutor {
    background-color: seagreen;
    color: white;
    padding: 4px 10px;
    border-radius: 8px;
  }
  /* show */
  .ajutor {
    position: fixed;
  }
  /* /show */
</style>
<h1>Pantofi</h1>
<p>Adidasi rosii de alergare: 300 de lei</p>
<p>Ghete albastre: 420 de lei</p>
<p>Tenisi albi: 220 de lei</p>
<p>Pantofi negri de scoala: 250 de lei</p>
<p>Cizme verzi de ploaie: 150 de lei</p>
<p>Sandale maro: 120 de lei</p>
<p>Pantofi gri de plimbare: 350 de lei</p>
<p>Balerini roz: 170 de lei</p>
<a class="ajutor" href="ajutor.html">Ajutor</a>
```

Derulează până jos de tot: Ajutor nu mai e acolo. Fără `bottom` și `right`, un element fix rămâne unde era locul lui când s-a deschis pagina. Aici, locul ăla era sub marginea de jos a ferestrei, așa că linkul nu apare niciodată.

---

## Misiune: Back to top

**Ce vei vedea**: în colțul din dreapta jos al ferestrei, un link spune **Back to top**. Derulează în jos: e tot acolo, în același colț. Apasă-l: pagina e din nou sus.

Wiki-ul tău are patru pagini, `wiki.html` și cele trei pagini cu subiecte, și se lungesc în fiecare săptămână. Pe un telefon, un cititor de la sfârșitul unei pagini are un drum lung înapoi sus, până la meniu.

- Fiecare pagină din wiki (`wiki.html` și cele trei pagini cu subiecte) are un link cu clasa `to-top` pe care scrie `Back to top`.
- Așteaptă în colțul din dreapta jos al ferestrei, la cel mult 40 de pixeli de jos și de dreapta.
- Rămâne acolo cât pagina se derulează, și pe un telefon.
- O apăsare pe el îl duce pe cititor înapoi în partea de sus a paginii.
