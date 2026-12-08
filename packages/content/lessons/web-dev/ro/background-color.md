Multe aplicații de pe telefon au un dark mode: text alb pe un fundal închis, mai blând cu ochii noaptea. Pagina stației tale e numai despre spațiu, așa că un cer de noapte în spatele ei s-ar potrivi. Pentru asta trebuie să colorezi ce e **în spatele** textului, nu textul.

## `background-color`

`color` colorează textul. `background-color` colorează spațiul din spatele lui:

```css preview
<style>
  /* show */
  .sfat {
    background-color: lightyellow;
  }
  /* /show */
</style>
<p>Antrenamentul incepe la cinci.</p>
<p class="sfat">Adu apa la fiecare partida.</p>
```

Un paragraf e un bloc, așa că fundalul lui e o bandă cât pagina de lată, în spatele textului.

Ia aceleași feluri de valori ca `color`: nume, coduri hex, `rgb()`, cu sau fără alpha.

## Toată pagina

Ca să colorezi toată pagina, dă-i fundalul lui `body`. `body` ține tot ce vezi:

```css preview
<style>
  /* show */
  body {
    background-color: #0b1d3a;
  }
  /* /show */
</style>
<h1>Bufnitele de noapte</h1>
<p>Jucam in fiecare vineri seara.</p>
```

Toată pagina e acum albastru de noapte.

## Textul și fundalul merg împreună

Un fundal închis are nevoie de text deschis, iar un fundal deschis are nevoie de text închis. Când schimbi unul, verifică-l și pe celălalt:

```css preview
<style>
  /* show */
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }
  /* /show */
</style>
<h1>Bufnitele de noapte</h1>
<p>Jucam in fiecare vineri seara.</p>
```

Tot ce e în `body` și nu are o culoare a lui ia `color`-ul lui `body`: paragrafe, liste, celule de tabel. Vei vedea exact de ce într-o lecție viitoare. Un element cu propria lui regulă, cum sunt paragrafele tale, păstrează culoarea din regula aia. Așa că verifică-le și pe ele.

## Strică-l intenționat

Dă-i lui body fundalul închis și lasă textul cum era:

```css preview
<style>
  p {
    color: #333333;
  }
  /* show */
  body {
    background-color: #0b1d3a;
  }
  /* /show */
</style>
<h1>Bufnitele de noapte</h1>
<p>Jucam in fiecare vineri seara.</p>
```

Abia îți mai vezi paragrafele gri închis pe albastrul de noapte. Textul nu s-a schimbat, dar acum nimeni nu mai poate citi pagina. De fiecare dată când schimbi un fundal, uită-te la textul de pe el.

---

## Misiune: Modul de noapte

**Ce vei vedea**: toată pagina e albastru de noapte, iar paragrafele sunt aproape albe. Cele două avertismente stau fiecare pe o bandă de culoarea lor. Unele titluri și linkuri s-ar putea să se citească greu deocamdată. Le repari în lecția următoare.

Designerul stației are culori pentru noapte. Albastrul de noapte, `#0b1d3a`, e pentru pagină. Un alb-albăstrui foarte deschis, `#f0f4ff`, e pentru textul ei.

- Fundalul paginii e `#0b1d3a`.
- Culoarea textului paginii, pusă pe `body`, e `#f0f4ff`.
- Paragrafele care nu sunt avertismente sau adresa sunt și ele `#f0f4ff`.
- Avertismentele au un fundal pe care celelalte paragrafe nu-l au.
