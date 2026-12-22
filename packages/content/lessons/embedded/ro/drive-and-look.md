```message
Omar: Pe Pământ, o mașină care se mișcă are o lumină care clipește, ca să nu treacă nimeni prin fața ei. Știu că pe Marte nu trece nimeni pe jos. Tot mi-ar plăcea una.
```

Știi să faci o lumină să clipească fără să aștepți. Știi să mergi până la o stâncă și să te
oprești înainte de ea. Acum pune-le împreună. Ce se întâmplă dacă doar copiezi ambele
programe într-unul singur?

Aproape ce trebuie. Dar programul cu stânca avea un `delay(50)` în buclă, ca să aibă timp să
se stingă sunetul vechi. Cu lumina în aceeași buclă, pauza aceea ține tura în loc. Cincizeci
de milisecunde nu sunt multe. Dar ai văzut cum se adună astfel de așteptări mici.

### Și privitul e o treabă

Așa că dă-i și privitului ceasul lui. La fiecare 50 de milisecunde e timpul să se uite, iar
între două priviri tura se învârte liberă. Treaba asta se uită la stâncă și hotărăște ce fac
roțile. Roțile în sine n-au nevoie de nicio treabă: rămân cum le-ai setat.

```cpp run lightSensor led light=20
#define LUMINA A0
#define LED 13

unsigned long ultimaPrivire = 0;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - ultimaPrivire >= 200) {
    ultimaPrivire = millis();
    digitalWrite(LED, analogRead(LUMINA) < 300);
  }
  // aici e loc pentru alte treburi
}
```

Programul acesta se uită la lumină de cinci ori pe secundă. Cât de des trebuie privit
fiecare lucru? Întreabă-te cât de repede se poate schimba. Amurgul durează o oră, deci
ajunge o dată pe minut. La o stâncă din fața unui rover în mers trebuie să te uiți de multe
ori pe secundă. La un buton, cât de des poți.

### Un senzor căruia îi ia timp

În programul tău încă se ascunde o așteptare mică. `pulseIn` așteaptă ecoul. Cu o stâncă la
un metru, asta durează 6 milisecunde. Cu nimic în față, durează 38. Pentru o lumină care
clipește nu e o problemă. Dar e bine să știi pe ce se duce timpul programului tău, așa cum
știi pe ce se duc banii tăi.

---

## Misiune: Lumina portocalie

Fă-l pe Dusty să meargă cu puterea 150 și să se oprească atunci când o stâncă e mai aproape
de **30 de centimetri**. Tot timpul, și cât merge, și după ce s-a oprit, LED-ul clipește: un
sfert de secundă aprins, un sfert stins.

**Rezultat așteptat**

Dusty merge până la stâncă cu lumina clipind și se oprește. Lumina clipește mai departe.

```found-in
Mașinile care se mișcă îi avertizează pe oameni, iar lumina nu trebuie să se oprească atunci când au treabă.
- forklift: Un stivuitor are pe acoperiș o lumină care clipește cât timp e pornit.
- truck: Un camion piuie când dă înapoi și se uită și în spatele lui.
- construction: O macara se rotește, ridică și clipește, toate în același timp.
```
