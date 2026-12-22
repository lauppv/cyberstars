```message
Ines: Am scris chiar eu programul pentru buton. O apăsare dimineața, iar Dusty se trezește și pleacă la lucru. A adormit foarte frumos. Asta a fost ieri. Am apăsat butonul de patruzeci de ori și n-a mișcat nicio roată.
```

Asta e greșeala de care orice inginer se teme cel mai tare. Un program care se blochează îți poate
spune ceva. Un program care doarme și nu se trezește nu spune absolut nimic. Nu e stricat. Așteaptă,
răbdător, o sonerie pe care n-a conectat-o nimeni.

Pe biroul tău scoți alimentarea și o iei de la capăt. Pe Marte nu poți.

### Întâi soneria, apoi patul

Înainte să adormi la hotel, pui alarma și te mai uiți o dată la ea. Aceeași regulă e valabilă și
pentru un cip. Înainte de `sleep_mode()`, tot ce îl poate trezi trebuie să fie pornit:

1. **Pinul** trebuie să fie ales.
2. **Grupul** lui trebuie să fie pornit.
3. Întreruperile trebuie să fie permise. Între `noInterrupts()` și `interrupts()` nu sunt.
4. **Funcția** pentru întrerupere trebuie să existe.

Dacă lipsește una dintre ele, nu există sonerie. Niciun compilator nu-ți spune. Toate liniile care
sunt acolo sunt corecte. Greșită e doar cea care nu e.

### Cum cauți ceva ce lipsește?

Pui ce ai lângă ce îți trebuie și verifici punct cu punct. E plictisitor, și e calea cea mai rapidă.
Piloții fac asta înaintea fiecărui zbor, cu o listă pe hârtie. Și cei care zboară de treizeci de ani.

Și mai e un truc: nu dormi în primul minut. Lasă-l pe Dusty să verifice întâi dacă soneria merge cât
e treaz. Dacă nu sună acum, nu va suna nici noaptea.

---

## Misiune: Soneria lipsă

Dusty ar trebui să doarmă adânc. Când cineva apasă butonul, trimite `Sunt treaz` și merge înainte o
secundă, apoi se oprește și doarme din nou. Dar nu se trezește niciodată. Parcurge lista și adaugă
ce lipsește.

**Rezultat așteptat**

Dusty doarme, iar o singură apăsare pe buton îl trezește și îl trimite la drum.

```found-in
O mașină aflată departe nu are voie să adoarmă niciodată fără sonerie.
- satellite: Sateliții au o parte care nu doarme niciodată și ascultă dacă vine un apel de trezire.
- alarm-clock: O alarmă pe care ai potrivit-o, dar n-ai pornit-o, e foarte tăcută.
```
