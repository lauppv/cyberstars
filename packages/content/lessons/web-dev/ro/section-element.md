O rețetă dintr-o carte de bucate are părți: de ce ai nevoie, cum o faci, cum o servești. Fiecare parte are propriul ei titlu mic, așa că găsești pașii fără să citești din nou lista cu ouă și lapte. Și o pagină web lungă are părți de felul ăsta.

## `<section>`

`<section>` conține o parte a unei pagini. Titlul părții vine primul, în ea:

```html preview
<h1>Clatite</h1>
<section>
  <h2>Ai nevoie de</h2>
  <p>Doua oua, o cana de lapte si o cana de faina.</p>
</section>
<section>
  <h2>Cum le faci</h2>
  <p>Amesteca totul, apoi coace cate o lingura in tigaia incinsa.</p>
</section>
```

Pagina arată cum ar arăta doar cu titlurile și paragrafele. O secțiune nu are un aspect al ei. Dar acum fiecare ține împreună titlul și textul ei, ca o singură parte cu nume.

## O secțiune are un titlu

O parte fără un titlu al ei nu e o secțiune. Dacă ai nevoie doar de o cutie pe care s-o stilizezi cu CSS, aia e un `<div>`, ca cardurile echipajului.

Titlul dintr-o secțiune e cu un nivel sub titlul de deasupra ei. Pe o pagină cu un `<h1>`, fiecare secțiune începe cu un `<h2>`.

## Strică-l intenționat

Pune titlul înaintea secțiunii, în afara ei:

```html preview
<h1>Clatite</h1>
<h2>Ai nevoie de</h2>
<section>
  <p>Doua oua, o cana de lapte si o cana de faina.</p>
</section>
```

Arată exact la fel. Dar acum secțiunea e o parte fără nume, iar titlul nu ține de nicio parte. Oricine citește HTML-ul, fie om, fie program, nu-și poate da seama despre ce e partea asta. Ține titlul înăuntru, sus.

---

## Misiune: Primele pagini din wiki

**Ce vei vedea**: pagina despre seră arată headerul site-ului, titlul **The Greenhouse** și o propoziție. Apoi arată părți ca **What grows here**, **Light** și **Water**, fiecare sub propriul titlu, apoi footerul.

Echipajul vrea un **wiki**: pagini care explică cum merg lucrurile pe stație. Primele două sunt despre seră și despre ecluză. Iată ce spune fiecare pagină:

```text
The Greenhouse
- the only green room on the station: fresh food, and a little fresh air
- what grows: tomatoes, beans, basil and lettuce; Kenji Arano, the botanist, looks after them
- light: blue and red lamps, 16 hours a day, then the plants rest
- water: the station cleans the water the crew used; the plants drink 60 liters a day

The Airlock
- a small room between the station and space, used for every space walk
- two doors, one to the station and one to space; only one opens at a time
- before a walk: the crew put on their suits inside, then pumps take the air out in 15 minutes
- nobody goes out alone; Commander Vega checks every suit and both doors
```

- Adaugă două pagini noi, `wiki-greenhouse.html` și `wiki-airlock.html`.
- Sunt construite ca celelalte: pagini întregi, în engleză, care pot arăta orice literă, cu un nume pentru tab-ul lor, folosind `style.css` al site-ului.
- Fiecare pagină are headerul cu meniul lui cu nume, un `<main>` cu cel mai mare titlu și footerul.
- Fiecare pagină își spune subiectul în cel puțin două părți, fiecare cu propriul titlu în ea.
- Titlurile merg în ordine: nu se sare peste niciun nivel.
- Pagina principală are un link către fiecare dintre cele două pagini.
