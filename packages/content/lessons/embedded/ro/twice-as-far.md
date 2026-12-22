```message
Omar: Dusty scrie „Am mers doi metri”. Am măsurat pe poză. E unul singur! Mă minte roverul ăsta?
Ines: El chiar crede asta. E altceva.
```

Dusty spune doi metri, rigla spune unul. Nu 1,8 și nu 1,3. **Exact** jumătate. O greșeală de
exact două ori, sau de exact zece ori, e un indiciu foarte bun. O roată care patinează sau
un număr greșit ți-ar da ceva strâmb. Doi înseamnă că undeva ceva e numărat de două ori sau
că se numără doar jumătate.

Ai mai întâlnit asta o dată. Îți amintești de sunetul care merge până la stâncă și se
întoarce?

### Cum arată un puls?

Aici se numără pulsurile unei roți. Uită-te de aproape la două dintre ele:

```signal
caption: Două pulsuri ale unei roți. De câte ori se schimbă pinul?
ROATA: LOW 12ms, HIGH [6ms], LOW 18ms, HIGH [6ms], LOW 12ms
```

Două pulsuri, sigur. Dar câte **fronturi** sunt? Numără-le cu degetul, în sus și în jos.

### Când sună soneria?

Când setezi o întrerupere, spui în ce clipă vrei să fii chemat. Sunt trei cuvinte pentru
asta:

- `RISING`: când pinul trece de pe LOW pe HIGH
- `FALLING`: când pinul trece de pe HIGH pe LOW
- `CHANGE`: de fiecare dată când se schimbă, în orice direcție

Niciunul nu e greșit. `CHANGE` e util când vrei să știi de ambele, de exemplu ca să măsori
cât durează un puls. Dar ce numeri trebuie să se potrivească cu numărul cu care înmulțești.
Cei 4,08 centimetri ai lui Dusty țin de un puls întreg.

---

## Misiune: Un metru e un metru

Iată programul. Dusty ar trebui să meargă cam doi metri, apoi să trimită câți centimetri a
mers. Află de ce numără totul de două ori. Ajunge un singur cuvânt.

**Rezultat așteptat**

Dusty merge doi metri și chiar asta spune.

```found-in
Numeri fronturi sau numeri pulsuri: diferența a încurcat mulți ingineri.
- bike: Dacă pui doi magneți pe o roată și uiți de asta, mergi dintr-odată de două ori mai repede.
- mouse: Unele mouse-uri numără intenționat toate fronturile, ca să simtă mișcări mai mici.
```
