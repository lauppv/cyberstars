Când se strică o mașină, un mecanic nu ghicește ce are. O deschide și se uită. Și browserele te lasă să te uiți înăuntru. Unealta se numește **Inspect** și îți arată fiecare cutie dintr-o pagină, cu padding-ul, border-ul și margin-ul ei.

## Cum îl deschizi

În Chrome, Edge sau Firefox, dă clic dreapta pe orice parte a unei pagini și alege **Inspect**. Se deschide un panou cu două jumătăți:

- într-o parte, HTML-ul paginii. Pune mouse-ul pe un rând, iar browserul luminează cutia acelui element pe pagină;
- în cealaltă parte, **Styles** ale elementului ales: fiecare regulă CSS pentru el, ale tale și ale browserului.

Merge și în previzualizarea ta: dă clic dreapta în ea.

## Desenul cutiei

Sub stiluri sau într-un tab numit **Computed** sau **Layout** e un desen al cutiei elementului, ca dreptunghiuri în dreptunghiuri:

```text
margin
  border
    padding
      content  (width × height)
```

Fiecare strat își arată numerele pe fiecare latură. Când muți mouse-ul pe pagină, browserul colorează straturile la fel: conținutul albastru, padding-ul verde, margin-ul portocaliu.

## Găsești un gol pe care nu l-ai făcut

Aici Inspect e foarte util. Să zicem că e un spațiu deasupra unui titlu și n-ai scris niciodată așa ceva. Inspectează titlul: vezi margin-ul portocaliu de deasupra, iar stilurile îți spun de unde vine. De multe ori vine din **stilurile proprii ale browserului**: titlurile și paragrafele au margin-uri pe care nu le-a scris nimeni.

Odată ce știi asta, îl poți schimba în CSS-ul tău:

```css preview
<style>
  /* show */
  h2 {
    margin-top: 0;
  }
  /* /show */
</style>
<p>Clubul nostru are doua parti.</p>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Poți chiar încerca valori direct acolo, în panoul Styles. Schimbă pagina imediat, dar doar până o reîncarci. Așa că copiază în fișierul tău valoarea care merge.

## Strică-l intenționat

Schimbă o valoare în panoul Styles din Inspect, apoi reîncarcă pagina. A dispărut! Inspect e pentru încercat și aflat. Schimbarea adevărată merge mereu în fișierele tale.

---

## Misiune: Golul de sub meniu

**Ce vei vedea**: pe fiecare pagină, cel mai mare titlu stă chiar sub meniu, fără niciun gol.

Pe fiecare pagină a site-ului tău e un gol între meniu și cel mai mare titlu al paginii. Nu l-ai scris niciodată. Folosește Inspect pe cel mai mare titlu și uită-te la stratul portocaliu de deasupra lui.

- Cel mai mare titlu nu are margin sus.
