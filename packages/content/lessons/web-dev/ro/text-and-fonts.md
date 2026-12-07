Uită-te la o felicitare de ziua ta, la un indicator rutier și la o bandă desenată. Literele arată foarte diferit: cu bucle, simple, desenate de mână. Fiecare stil de litere e un **font**. Fontul schimbă cum se simte o pagină înainte să citească cineva vreun cuvânt.

## `font-family`

`font-family` alege fontul:

```css preview
<style>
  /* show */
  body {
    font-family: Verdana;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

`body` ține tot ce vezi, așa că tot ce e pe pagină ia fontul ăsta. Vei învăța exact de ce într-o lecție viitoare.

Un nume de font cu spații merge între ghilimele: `font-family: "Times New Roman";`.

## O listă, nu un singur font

Dar e o problemă. Un font apare doar dacă dispozitivul vizitatorului îl are. Verdana e pe aproape orice calculator, dar nu pe orice telefon. Dacă lipsește, browserul folosește fontul lui obișnuit, iar pagina ta arată altfel decât ți-ai propus.

Așa că dai o **listă**, cu cel mai bun font primul:

```css preview
<style>
  /* show */
  body {
    font-family: Verdana, Geneva, sans-serif;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Browserul încearcă Verdana. Dacă dispozitivul nu-l are, încearcă Geneva. Dacă dispozitivul nu are niciunul, ia orice font `sans-serif` are.

Ultimul cuvânt e o **familie generică**: un fel de font pe care îl are orice dispozitiv.

- `sans-serif`: litere simple, fără „piciorușe” la capete, ca textul ăsta;
- `serif`: litere cu piciorușe, ca într-o carte tipărită;
- `monospace`: fiecare literă are aceeași lățime, ca în cod.

Termină mereu lista cu una dintre ele. Așa pagina primește mereu **felul** potrivit de font.

## Strică-l intenționat

Alege un font pe care nu-l are aproape nimeni, fără nimic după el:

```css preview
<style>
  /* show */
  body {
    font-family: Papyrus;
  }
  /* /show */
</style>
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Pe calculatorul tău poate arăta cum ai vrut. Dar pe un telefon fără Papyrus, browserul arată fontul lui obișnuit, de multe ori unul `serif`, iar pagina ta arată ca un ziar. Adaugă `, sans-serif` la final și browserul folosește felul potrivit de font.

---

## Misiune: Fonturile stației

**Ce vei vedea**: paragrafele într-un font simplu, ca Verdana, iar cel mai mare titlu într-un font cu piciorușe, ca Georgia.

Pagina ta folosește încă fontul obișnuit al browserului.

- Textul paginii folosește o listă de fonturi care se termină cu `sans-serif`.
- Cel mai mare titlu folosește alt font decât paragrafele.
