Prima pagină a unui ziar de școală arată câteva articole, fiecare în cutia lui: un titlu, două rânduri și „citește mai mult la pagina 4”. Fiecare cutie are sens singură. Ai putea s-o decupezi și s-o prinzi pe un perete, și tot ar spune tot ce are de spus. HTML numește o bucată de felul ăsta **article**.

## `<article>`

`<article>` conține o bucată care stă singură în picioare: o poveste, o postare, un produs dintr-un magazin, un card dintr-o listă.

```html preview
<h1>Magazinul nostru</h1>
<article>
  <h2>Pulover albastru</h2>
  <p>Calduros si moale, in toate marimile.</p>
  <p><a href="pulover.html">Vezi puloverul</a></p>
</article>
<article>
  <h2>Fular rosu</h2>
  <p>Destul de lung ca sa-ti faca de doua ori turul gatului.</p>
  <p><a href="fular.html">Vezi fularul</a></p>
</article>
```

Din nou, niciun aspect nou. Fiecare articol conține titlul, textul și linkul lui, iar fiecare are sens fără celălalt.

## Article sau section?

Pune o singură întrebare: ar avea sens singur, în altă parte? Un card de produs ar avea, așa că e un article. „Ai nevoie de” dintr-o rețetă n-ar avea: e o parte a rețetei, o secțiune.

Rețeta întreagă, pe pagina ei, ar avea sens singură. Așa că și ea e un article, cu secțiunile ei în el:

```html
<main>
  <article>
    <h1>Clatite</h1>
    <p>Clatite usoare pentru patru oameni.</p>
    <section>...</section>
    <section>...</section>
  </article>
</main>
```

## Strică-l intenționat

Uită tagul de închidere `</article>` al puloverului:

```html preview
<h1>Magazinul nostru</h1>
<article>
  <h2>Pulover albastru</h2>
  <p>Calduros si moale, in toate marimile.</p>
<article>
  <h2>Fular rosu</h2>
  <p>Destul de lung ca sa-ti faca de doua ori turul gatului.</p>
</article>
```

Arată la fel. Acum dă click dreapta pe fular și alege **Inspect**: articolul fularului e **în** articolul puloverului. Decupează puloverul din pagină și fularul vine cu el. Fiecare bucată are nevoie de propriul tag de închidere.

---

## Misiune: Prima pagină a wiki-ului

**Ce vei vedea**: o pagină nouă arată:

```text
Station Wiki
What the crew knows about life on board, written down for everyone.

The Greenhouse
Where our food grows, under blue and red lamps.
Read about the greenhouse

The Airlock
The small room between the station and space.
Read about the airlock
```

Wiki-ul tău are două pagini, dar nicio pagină nu le înșiră, iar meniul nu duce acolo.

- Adaugă o pagină nouă, `wiki.html`, construită ca celelalte, de la header la footer.
- Meniul fiecărei pagini are un al cincilea link, `Wiki`, către ea.
- Pe ea, un element cu clasa `wiki-list` conține câte o intrare pentru fiecare pagină din wiki.
- Fiecare intrare e o bucată care stă singură în picioare: subiectul ca titlu, o propoziție și un link către pagina lui.
- Pe cele două pagini din wiki, cel mai mare titlu și secțiunile stau împreună ca o singură bucată, în `<main>`.

Pagina comandantului e într-un folder, așa că meniul ei are nevoie de `../wiki.html`.
