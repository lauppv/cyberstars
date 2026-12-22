```message
Omar: I-am spus lui Dusty să meargă trei secunde și a mers. Cât de departe a ajuns? „Cam doi metri” nu e un răspuns, trebuie să-l desenez pe harta mea.
Ines: Am ceva pentru tine. Pe fiecare roată e un disc mic cu fante. De fiecare dată când roata se învârte puțin, o lumină trece printr-o fantă.
```

Fiecare fantă dă un puls scurt. O tură de roată dă 20 de pulsuri. Dacă le numeri, știi cât
s-a învârtit cu adevărat roata, orice ar spune ceasul.

```wiring
2 <- OUT
3 <- OUT
```

Pinul 2 e pentru partea stângă, pinul 3 pentru partea dreaptă.

### Prea rapid ca să te uiți la el

La viteză maximă, un puls stă pe HIGH cam o sutime de secundă. Ai putea să întrebi pinul la
fiecare tură din `loop()`, cum faci cu butonul. Dar dacă o tură durează puțin mai mult,
pentru că măsori distanța până la o stâncă, trec câteva pulsuri cât te uiți în altă parte.
Nimeni nu-ți spune că le-ai ratat. Harta ta e greșită, pur și simplu.

Gândește-te la o sonerie. Fără ea, ar trebui să mergi la ușă în fiecare minut ca să vezi
dacă e cineva acolo. Cu ea, îți citești cartea, iar soneria te cheamă. Atunci deschizi și te
întorci la cartea ta, la aceeași pagină.

Cipul are o astfel de sonerie. Se numește **întrerupere**.

### Cum pornești soneria

Scrii o funcție mică și îi spui cipului: „ori de câte ori se întâmplă **asta** pe pinul
**acesta**, lasă totul, rulează funcția mea, apoi continuă de unde ai rămas.”

```cpp run motors wheelCounters
#define ROATA_STANGA 2

volatile int pulsuri = 0;

void numaraStanga() {
  pulsuri++;
}

void setup() {
  Serial.begin(9600);
  pinMode(ROATA_STANGA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numaraStanga, RISING);

  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  digitalWrite(4, HIGH);
  analogWrite(5, 100);       // merge doar partea stanga
  delay(4000);               // si nimeni nu se uita la pin!
  analogWrite(5, 0);
  delay(500);
  Serial.println(pulsuri);
}

void loop() {
}
```

Cât programul doarme în `delay(4000)`, număratul merge mai departe. Acum lucrurile noi, pe
rând:

- `attachInterrupt` pornește soneria: ce pin, ce funcție și când. Doar pinii 2 și 3 au o
  sonerie de felul acesta. De aceea a legat Ines roțile acolo.
- `RISING` înseamnă clipa în care pinul trece de pe LOW pe HIGH.
- Scrii `numaraStanga` fără `()`. Nu o apelezi. Doar îi spui cipului cum se numește.
- `volatile` din fața variabilei îi spune cipului că numărul acesta se poate schimba în
  orice clipă, chiar și când programul se uită în altă parte. Orice variabilă pe care o
  schimbă o astfel de funcție are nevoie de el. Lecția următoare îți arată ce se întâmplă
  fără el.

### Deschide ușa și întoarce-te

Funcția trebuie să fie foarte scurtă. Cât rulează ea, tot restul stă pe loc, chiar și
ceasul. Numără, notează ceva și pleacă. Fără `delay`, fără `Serial.print`.

---

## Misiune: Ambele roți

În programul acesta, Dusty face deja o curbă timp de trei secunde. Numără pulsurile de la
**ambele** roți. Când Dusty stă pe loc, trimite două rânduri, o singură dată:

```text
Stanga: 12
Dreapta: 7
```

Numerele acestea sunt doar un exemplu. Vei obține numerele tale.

**Rezultat așteptat**

Roata stângă dă cam de două ori mai multe pulsuri decât cea dreaptă. Într-o curbă la
dreapta, ea are drumul mai lung.

```found-in
Întreruperile lasă un cip să doarmă sau să lucreze și tot nu-i scapă niciodată nimic.
- mouse: Rotița unui mouse dă pulsuri, iar fiecare cheamă cipul.
- keyboard: O tastă îți trezește laptopul adormit printr-o întrerupere.
- bike: Un magnet de pe roată dă câte un puls la fiecare tură, iar calculatorul de bord numără.
```
