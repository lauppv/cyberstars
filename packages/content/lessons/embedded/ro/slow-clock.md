```message
Omar: Am măsurat drumul până la stânca mare: zece secunde la puterea 100, iar Dusty ajunge chiar în fața ei. Așa că Dusty merge după ceasul lui și se oprește când acesta arată zece. Azi a intrat direct în stâncă. Timpul trece mai încet pe Marte?
Ines: Nu. Cred că programul meu e cel lent.
```

Programul lui Dusty numără secundele și măsoară lumina în același timp. Nu are niciun
`delay` lung, totul arată cum ai învățat. Și totuși ceasul rămâne în urmă. Nu o singură
dată, ci câte puțin în fiecare secundă. Când ceasul lui Dusty a arătat zece, el mersese
deja mai mult de douăsprezece, iar stânca era acolo cu mult înainte.

Greșelile mici care se adună sunt greu de văzut. La o secundă de test totul arată bine. La
zece secunde arată aproape bine. Trebuie să îl lași să ruleze o vreme.

### Când te uiți de fapt la ceas?

Să zicem că vrei să faci ceva la fiecare 100 de milisecunde. Dar în programul acesta, o
tură din `loop()` durează 30, pentru că măsurarea luminii ia ceva timp. Deci nu te uiți tot
timpul la ceas. Te uiți la 30, 60, 90, 120.

La 90 e prea devreme. La 120 vezi că e timpul. Ai întârziat 20 de milisecunde. Nu e o
tragedie, se mai întâmplă.

Întrebarea e ce urmează. **Când e data viitoare?** Există două răspunsuri:

```signal
caption: Aceeași treabă, ținută minte în două feluri. O tură durează 30 ms
step: „La 100 după ce am făcut-o.” Cele 20 ms se pierd, de fiecare dată din nou
GATA: LOW 120ms, HIGH [10ms], LOW 110ms, HIGH [10ms], LOW 110ms, HIGH [10ms], LOW 30ms
step: „La 100 după ce ar fi trebuit să o fac.” Uneori întârzie, dar niciodată tot mai mult
GATA: LOW 120ms, HIGH [10ms], LOW 80ms, HIGH [10ms], LOW 80ms, HIGH [10ms], LOW 90ms
```

E ca atunci când prinzi autobuzul. Dacă azi întârzii cinci minute, mâine autobuzul vine
tot la opt. Nu muți tot orarul cu cinci minute pentru că ai dormit prea mult.

### Două feluri de treburi

Pentru o lumină care clipește, primul fel e bun. Nimeni nu observă câteva milisecunde. Dar
când **numeri** ceva, astfel încât o sută de pași mici trebuie să facă exact zece secunde,
pașii trebuie să urmeze orarul.

---

## Misiune: Din nou la timp

Acesta e programul. Dusty pornește cu `mergi(100, 100)`. Zece pași de câte 100 de
milisecunde fac o secundă, iar la fiecare secundă trimite un rând. La secunda 10 oprește
roțile. Ceasul lui rămâne în urmă. Găsește linia care mută orarul și repar-o. Lasă
măsurarea luminii așa cum e.

**Rezultat așteptat**

Dusty merge zece secunde adevărate și se oprește în fața stâncii. După douăsprezece
secunde spune `Secunda: 12`, nu `Secunda: 10`.

```found-in
Greșelile mici dintr-un ceas cresc cu fiecare zi.
- watch: Un ceas ieftin întârzie câteva secunde pe săptămână, iar timp de o lună nu observă nimeni.
- satellite: Sateliții GPS poartă cele mai bune ceasuri pe care le avem. O eroare minusculă te-ar pune într-un râu.
- bell: Ceasul unei biserici vechi trebuie potrivit din nou de mână, din același motiv.
```
