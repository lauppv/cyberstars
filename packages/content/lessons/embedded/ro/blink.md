```message
Omar: Vești proaste. Dusty a mers drept până la o stâncă mare și acum stă cu botul lipit de ea. Singura cale de ieșire e cu spatele.
Ines: Atunci dă înapoi, ca un camion. Iar un camion care dă înapoi clipește, ca să nu treacă nimeni prin spatele lui. Și Dusty ar trebui să clipească.
```

O lumină care stă aprinsă spune „sunt aici”. O lumină care **clipește** spune „atenție, fac
ceva”. Mai spune și că programul încă rulează: un program care s-a oprit nu poate clipi. Așa
că azi Dusty învață să clipească.

### Partea care nu se termină niciodată

În lecția trecută ai scris totul în `setup()`. Cipul rulează `setup()` o singură dată, când
primește curent. Apoi trece la `loop()`, și aici vine partea interesantă: când ajunge la
sfârșitul lui `loop()`, se întoarce la început și o rulează din nou. Și din nou, până când
cineva îi ia curentul.

De ce ar vrea cineva așa ceva? Gândește-te la un program de pe calculatorul tău: își face
treaba și se termină. Dar un rover nu e niciodată „gata”. Trebuie să se uite după stânci și să
asculte baza toată ziua. Deci programul lui nu trebuie să se termine niciodată.

### Așteptarea

Ca să clipească, lumina trebuie să se aprindă, să aștepte, să se stingă și iar să aștepte.
Pentru așteptare există **delay()**. Îi dai un timp în **milisecunde**, iar cipul se oprește pe
linia aceea până trece timpul. Într-o secundă sunt 1000 de milisecunde, deci `delay(1000)`
așteaptă o secundă, iar `delay(500)` așteaptă o jumătate de secundă.

Iată o lumină care stă aprinsă două secunde, apoi stinsă una. Rulează programul:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(2000);
  digitalWrite(LED, LOW);
  delay(1000);
}
```

Hai să citim `loop()` linie cu linie:

1. `digitalWrite(LED, HIGH)` aprinde lumina
2. `delay(2000)` așteaptă două secunde. Nu se schimbă nimic, deci lumina rămâne aprinsă
3. `digitalWrite(LED, LOW)` o stinge
4. `delay(1000)` așteaptă o secundă, cu lumina stinsă
5. `loop()` se termină, așa că cipul se întoarce la pasul 1

Iată ce se întâmplă pe pinul 13:

```signal
caption: Două secunde aprins, o secundă stins, apoi la fel din nou
LED: (HIGH [2s], LOW [1s]) x3
```

O aprindere și o stingere durează împreună trei secunde. Asta se numește **perioadă**: timpul
până când totul o ia de la capăt.

`pinMode` rămâne în `setup()`, pentru că pinul are nevoie de el o singură dată.

### Chiar avem nevoie de al doilea delay?

Lumina e deja stinsă, de ce să mai așteptăm o dată? Hai să scoatem ultima linie. Rulează și
uită-te la lumină:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(2000);
  digitalWrite(LED, LOW);
}
```

Acum lumina pare aprinsă tot timpul! De fapt se stinge, dar `loop()` pornește din nou imediat
și o aprinde la loc. Lumina e stinsă doar câteva milionimi de secundă și niciun ochi nu e
atât de rapid.

Așa că ține minte: lumina rămâne cum e atât timp cât spune **următorul** `delay`. Dacă vrei să
vezi ceva, dă-i timp.

---

## Misiune: Ieșire cu spatele

`setup()` apelează deja `inapoi()`, una dintre funcțiile pentru roți din lecția trecută, deci
Dusty dă înapoi, departe de stâncă. Cât timp merge, fă-i LED-ul să clipească **de două ori pe
secundă**, fără oprire. La fiecare clipire, lumina stă aprinsă exact cât stă stinsă.

Cât durează fiecare așteptare? Calculează înainte să scrii.

**Rezultat așteptat**

În primele trei secunde, lumina se aprinde de șase ori. Dusty se îndepărtează de stâncă, iar
lumina nu se oprește din clipit.

```found-in
O luminiță care clipește e cel mai simplu mod prin care un aparat spune că lucrează.
- truck: Multe camioane clipesc și piuie când dau înapoi, ca să nu treacă nimeni prin spatele lor.
- car: Semnalizarea unei mașini clipește o dată sau de două ori pe secundă, ca să o observe ceilalți șoferi.
- bike: De multe ori, lumina din spate a unei biciclete clipește, pentru că o lumină care clipește se observă mai ușor.
```
