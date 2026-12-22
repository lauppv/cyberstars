```message
Omar: Noaptea trecută, bateria lui Dusty s-a golit în mijlocul câmpului. „Dusty nu răspunde” e cea mai urâtă propoziție din viața mea.
Ines: Soarele umple la loc bateria dimineața, dar numai dacă Dusty se oprește înainte să fie goală. Trebuie să știe cât de plină e și să parcheze la timp.
```

O baterie nu numără cât a mai rămas în ea. Dar dă un indiciu: tensiunea ei scade încet pe
măsură ce se golește. Bateria lui Dusty are 8,4 volți când e plină și 6,6 volți când e
goală. Deci, dacă măsori tensiunea, știi cum stai.

### Prea mult pentru pin

E o problemă. Un pin poate măsura până la 5 volți. 8,4 volți l-ar arde.

Ines a rezolvat-o cu două piese mici, două rezistențe de aceeași mărime, una după alta.
Fiecare ia jumătate din tensiune, iar pinul stă la mijloc. Asta se numește **divizor de
tensiune**.

```wiring
A2 <- +
```

```text
baterie 8.4 V ---[ rezistenta ]---+---[ rezistenta ]--- 0 V
                                  |
                                 A2: 4.2 V
```

Deci A2 măsoară doar jumătate din adevăr, iar programul tău trebuie să se gândească la
cealaltă jumătate.

### De pe o riglă pe alta

Vrei procente. La 8,4 volți ar trebui să spună 100, la 6,6 volți 0. Află întâi ce dă
`analogRead` la ambele capete:

- plină: 8,4 / 2 = 4,2 volți, iar 4,2 / 5 \* 1023 e cam **859**
- goală: 6,6 / 2 = 3,3 volți, iar 3,3 / 5 \* 1023 e cam **675**

Acum ai două rigle, una de la 675 la 859 și una de la 0 la 100. Ca să treci de pe una pe
alta există o funcție gata făcută:

```cpp
map(x, deLaMin, deLaMax, laMin, laMax)
```

Se uită unde stă x pe prima riglă și îți spune același loc pe a doua. Aici transformă
lumina într-un număr de stele, de la 0 la 5:

```cpp run lightSensor
#define LUMINA A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  int stele = map(analogRead(LUMINA), 0, 1023, 0, 5);
  Serial.print("Lumina: ");
  for (int i = 0; i < stele; i++) {
    Serial.print("*");
  }
  Serial.println();
  delay(1000);
}
```

### map nu se oprește la capăt

`map` nu are garduri. Dacă bateria trece puțin de 8,4 volți, imediat după ce a umplut-o
soarele, îți dă 105 la sută. Sub 6,6 volți îți dă un număr sub zero. Știi ce ai de făcut
în privința asta.

Funcționează cu numere întregi, așa că tot ce e după virgulă e tăiat. Pentru procente e în
regulă.

---

## Misiune: Parchează la timp

Programul tău are deja gata funcția `mergi()` din Partea 3.

- O dată pe secundă, trimite cât de plină e bateria, așa: `Baterie: 55%`. Numărul nu trece
  niciodată de 100 și nu scade niciodată sub 0.
- Cât timp bateria are mai mult de 20%, mergi înainte cu `mergi(200, 200)`.
- La 20% sau mai puțin, oprește roțile. Trimite în continuare nivelul bateriei,
  în fiecare secundă.

**Rezultat așteptat**

Dusty merge, iar numărul scade. La 20% se oprește și rămâne acolo, cu puțină energie
rămasă. Un program care merge mai departe se stinge în mijlocul câmpului.

```found-in
Numărul acela mic din colțul unui ecran e o presupunere bine gândită.
- car: O mașină electrică îți arată kilometri, ceea ce e și mai greu de ghicit.
- drone: O dronă zboară singură acasă când îi scade tensiunea.
- robot: Un aspirator robot se întoarce la încărcător înainte să i se golească bateria.
```
