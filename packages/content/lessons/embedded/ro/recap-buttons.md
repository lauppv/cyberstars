```message
Omar: Azi Dusty hotărăște singur când se oprește. Un drum scurt și lent, dar unul adevărat!
Ines: Vreau un buton de pornire. Nu se mișcă nimeni până nu mă dau eu la o parte.
```

Hai să punem cap la cap ce ai învățat în partea asta:

- `pinMode(pin, INPUT_PULLUP)` îi dă pinului un HIGH liniștit când nu e legat nimic la el.
- Un buton sau o bară de protecție îl trage la `LOW`, deci LOW înseamnă apăsat.
- `digitalRead(pin)` se uită o dată, acum. Ca să observi ceva, trebuie să te uiți tot timpul.
- O schimbare, de la HIGH la LOW, apare o singură dată la fiecare apăsare. Ține minte ultima citire
  ca să o găsești.
- Contactele adevărate tremură câteva milisecunde. Așteaptă, apoi citește din nou.
- O stare, ca „lumina e aprinsă”, trăiește într-o variabilă din afara lui `loop()`.

### Când aștepți ceva

În misiunea asta, Dusty face lucrurile unul după altul: așteaptă butonul, apoi merge, apoi
așteaptă stânca. Când povestea are o ordine clară, o poți scrie în ordinea aceea, cu o buclă care
nu face altceva decât să aștepte:

```cpp
while (digitalRead(BUTON) == HIGH) {
}
```

În cuvinte: cât timp nu apasă nimeni, stai aici. Acoladele goale nu sunt o greșeală. Cipul întreabă
pinul iar și iar și merge mai departe când se schimbă răspunsul.

Poți pune o astfel de poveste în `setup()`, pentru că se întâmplă o singură dată, și poți lăsa
`loop()` goală. Sau poți ține o stare și poți face totul în `loop()`. Ambele sunt corecte.
Alege-o pe cea pe care ai înțelege-o mai ușor peste o lună.

Tremuratul nu e o problemă când aștepți **primul** LOW: prima atingere e de ajuns, iar ce vine după
ea nu contează.

---

## Misiune: Primul drum

1. Dusty așteaptă. Roțile stau pe loc și lumina e stinsă.
2. Când butonul e apăsat, trimite `Am plecat`, își aprinde lumina și merge încet înainte.
3. Când bara atinge o stâncă, oprește roțile, stinge lumina și trimite `Am atins o stanca`.
4. După aceea rămâne unde e.

Funcțiile pentru roți te așteaptă deja acolo. Folosește 9600 baud.

**Rezultat așteptat**

Nimic nu se mișcă înainte de apăsare. Apoi Dusty merge cu lumina aprinsă, atinge stânca și se
oprește. Baza citește două rânduri.

```found-in
Apeși ca să pornească, atinge ca să se oprească: multe mașini lucrează în ordinea asta.
- washing-machine: Apeși pornire, iar mașina merge până când un senzor spune că e gata.
- drill: O mașină de găurit coboară până atinge un întrerupător, apoi urcă la loc.
- robot: Un robot de tuns iarba pornește de la un buton și se întoarce când atinge un copac.
```
