```message
Ines: În noaptea asta treaba e serioasă. Minus 20 de grade, fără soare și cu o baterie aproape goală. Dacă Dusty face totul bine, îl revedem dimineață.
Omar: Și dacă nu?
Ines: Atunci avem un bolovan foarte scump.
```

Ce știi despre noapte:

- consum = curent \* timp. Să fii treaz costă mult, chiar și când nu faci nimic.
- În idle, ceasul și portul serial merg mai departe. În somnul adânc se oprește totul, și `millis`.
- Watchdog-ul te trezește după o secundă. Secundele le numeri tu.
- Înainte să dormi, lasă ultimul mesaj să plece și oprește roțile.
- Ce trebuie să te trezească trebuie pornit înainte să adormi.

### O zi din viața unei mașini

Aproape orice mașină mică cu baterie are același ritm: se trezește, măsoară, poate trimite ceva,
doarme din nou. Arta e să fii treaz cât mai puțin timp. Fiecare `delay` de care nu ai nevoie consumă
energie. O măsurătoare durează o zecime de milisecundă. Un rând de text durează zece. O secundă de
așteptare e de o sută de ori mai mult decât amândouă.

Deci înainte să scrii programul, gândește-te ce trebuie să se întâmple în **fiecare** secundă și ce
doar din când în când.

### Când e dimineață?

Când e lumină. Știi cum să transformi citirea senzorului de lumină într-o decizie. Noaptea citește
cam 50, dimineața peste 500.

---

## Misiune: Ne vedem dimineață

Programul tău are deja funcția `mergi()` din Partea 3, și `dormiOSecunda` la fel.

1. Seara, Dusty merge la adăpost: cu `mergi(70, 70)` până la stânca cea mare, până o atinge bara de
   protecție. Acolo se oprește.
2. Noaptea, Dusty se trezește o dată pe secundă. După fiecare a **cincea** secundă de somn, trimite
   temperatura în grade întregi, pe rândul ei, de exemplu `-20`.
3. Când e lumină, adică mai mult de **50 de procente** la senzorul de lumină, noaptea s-a terminat.
   Dusty trimite `Buna dimineata`, aprinde lampa de pe pinul 13 și o lasă aprinsă. De atunci încolo
   nu mai trimite nimic.

Drumul consumă cea mai mare parte a bateriei. La final trebuie să rămână cel puțin **10 procente**.

**Rezultat așteptat**

Dusty parchează la stâncă. Câteva rânduri scurte în întuneric. Și apoi, odată cu soarele, o lampă. Un
Dusty care stă treaz, sau care doarme cu roțile pornite, e până dimineață un bolovan foarte scump.

```found-in
Doarme, se trezește, măsoară, trimite, doarme: peste tot sunt mașini care trăiesc așa.
- plant: Senzorii dintr-o pădure pândesc focul ani întregi, cu o baterie ca de jucărie.
- satellite: Un modul aterizat pe Lună trebuie să treacă printr-o noapte de două săptămâni.
- heater: O cutiuță de pe calorifer numără zece ani cât ai consumat, fără baterie nouă.
```
