```message
Omar: În noaptea asta Dusty păzește baza. Ar trebui să patruleze: două secunde înainte, două secunde înapoi, iar și iar. Și vreau o lumină care clipește, ca să văd că trăiește. Totul în același timp, te rog.
```

Încearcă să plănuiești asta cu `delay`. Lumina se schimbă de patru ori pe secundă, iar
roțile își schimbă sensul la fiecare două secunde. Aprinzi lumina, aștepți, o stingi,
aștepți, de opt ori, apoi roțile... Ar trebui să tai ambele treburi în bucăți mici și să
le amesteci de mână. Iar dacă Omar spune apoi „mai bine la 2,3 secunde”, o iei de la
capăt.

Cu ceasul e aproape prea ușor.

### Fiecare treabă are memoria ei

Gândește-te la o asistentă medicală cu doi pacienți. Unul are nevoie de o pastilă la
fiecare oră, celălalt la fiecare patru ore. Asistenta nu amestecă cele două planuri. Pentru
fiecare pacient există o foaie pe care scrie când a primit ultima pastilă. Trecând iar și
iar pe lângă ele, asistenta se uită la fiecare foaie: e timpul?

În cod, fiecare treabă primește propria variabilă cu ultima dată și propriul timp:

```cpp run
unsigned long ultimulTic = 0;
unsigned long ultimulDong = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long acum = millis();

  if (acum - ultimulTic >= 700) {
    ultimulTic = acum;
    Serial.println("tic");
  }

  if (acum - ultimulDong >= 3000) {
    ultimulDong = acum;
    Serial.println("        DONG");
  }
}
```

Cele două `if`-uri nu se cunosc între ele. Poți schimba unul, îl poți scoate sau poți
adăuga un al treilea, iar celelalte nu simt nimic. Așa Dusty poate avea zece treburi,
fiecare de trei sau patru linii.

### Singura regulă

Funcționează doar cât timp **nimeni nu ține tura în loc**. Fiecare treabă trebuie să fie
scurtă: privește, fă un lucru mic, mergi mai departe. Dacă una dintre ele conține un
`delay(1000)`, toate celelalte așteaptă și ele acea secundă. Un singur om lent la ușă și
stă toată strada.

Roțile sunt ușor de ținut într-o treabă. `mergi()` le pornește și se întoarce imediat, iar
ele se învârt până când cineva apelează din nou `mergi()`. Deci treaba cu patrula nu face
nimic timp de două secunde, apoi face un singur lucru mic: întoarce roțile în sens invers.
Un `bool` poate ține minte în ce sens merge Dusty acum, iar `!` îl întoarce, ca la lumină.

---

## Misiune: De patrulă

Programul tău are deja gata funcția `mergi()` din Partea 3. Două treburi în același timp:

- LED-ul clipește: 250 de milisecunde aprins, 250 stins.
- Dusty pornește cu `mergi(150, 150)`. La fiecare **două secunde** își întoarce roțile în
  sens invers: `mergi(-150, -150)` ca să meargă înapoi, `mergi(150, 150)` ca să meargă din
  nou înainte. Prima schimbare vine după două secunde.

**Rezultat așteptat**

Dusty merge încolo și încoace în fața bazei. LED-ul clipește uniform, chiar și în momentul
în care roțile își schimbă sensul.

```found-in
Un singur cip mic cu multe treburi e regula, nu excepția.
- car: Un singur cip din ușa mașinii mișcă geamul, oglinda și încuietoarea.
- coffee: Un aparat încălzește apa, arată ora și așteaptă degetul tău.
- alarm-clock: Arată ora, face două puncte să clipească și pândește ora la care trebuie să sune.
```
