Când îi spui unui prieten ceva important, vocea ți se schimbă. „Nu atinge cuptorul, e **fierbinte**.” Sau spui un cuvânt mai apăsat: „Am zis _marți_, nu joi.” Când scrii, arăți asta cu text îngroșat și înclinat.

HTML are două tag-uri pentru asta. Ele nu schimbă doar cum arată textul. Spun ce **înseamnă**.

## `<strong>`: asta e important

```html preview
<p><strong>Nu atinge cuptorul</strong>, inca e fierbinte.</p>
```

`<strong>` înseamnă „partea asta e importantă”. Browserele o arată **îngroșată**, iar un screen reader o poate spune mai apăsat. (Un screen reader e o aplicație care citește pagina cu voce tare.)

## `<em>`: spune cuvântul ăsta altfel

```html preview
<p>Am zis <em>marti</em>, nu joi.</p>
```

`<em>` vine de la **emphasis**, adică accent: cuvântul pe care îl spui mai apăsat când citești propoziția cu voce tare. Browserele îl arată _înclinat_.

Mută `<em>` și propoziția înseamnă altceva:

```html preview
<p><em>Eu</em> am zis marti, nu joi.</p>
```

Acum ideea e cine a zis, nu ce zi.

Ambele tag-uri merg **în** paragraf, în jurul cuvintelor la care se referă. Restul paragrafului rămâne cum era.

## Și `<b>` și `<i>`?

Pe alte pagini poți vedea `<b>` (bold, îngroșat) și `<i>` (italic, înclinat). Ele schimbă doar aspectul. Nu spun nimic despre înțeles. Când ceva e important sau spus mai apăsat, folosește `<strong>` și `<em>`.

## Strică-l intenționat

Uită să închizi `<strong>`:

```html preview
<p><strong>Nu atinge cuptorul, inca e fierbinte.</p>
<p>Cina e la sapte.</p>
```

Acum tot ce vine după poate fi îngroșat, chiar și paragraful următor. Browserul nu știe unde se termină partea importantă. Închide-l și doar cuvintele din el rămân îngroșate.

---

## Misiune: Un avertisment

**Ce vei vedea**: în partea Today on Board, un avertisment cu cele mai importante cuvinte îngroșate. De exemplu:

```text
Hatch 3 stays closed while the panels are repaired.     ("Hatch 3 stays closed" ingrosat)
```

Fișierul tău `index.html` are părțile lui. Ceva de la bord are nevoie de un avertisment.

- Un paragraf are un avertisment.
- Cele mai importante cuvinte din avertisment sunt în `<strong>`.
- Undeva pe pagină, un cuvânt pe care l-ai spune mai apăsat e în `<em>`.
