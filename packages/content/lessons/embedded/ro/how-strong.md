```message
Ines: Ți-am schimbat tăria din 5 în 1, și Dusty a adormit pe drum. Apoi am încercat 100, și a scuturat din cap ca cineva care nu vrea să mănânce spanac.
```

Tăria e doar un număr, și tu trebuie să-l alegi. Ambele capete sunt proaste, fiecare în felul lui.

**Prea slab**, și Dusty face prea puțin. Ajunge acolo, dar durează o veșnicie. Când mai sunt doar
două grade, virarea e atât de mică încât nu se întâmplă aproape nimic.

**Prea tare**, și Dusty exagerează. Se repede spre locul potrivit, nu poate opri la timp și trece
de el. Acum greșește în partea cealaltă, și se repede înapoi. Și iar.

### Încearcă fără rover

Știi programul acesta. Vrea să ajungă de la 0 la 100. Rulează-l, apoi schimbă `TARIE` în 1.8, și
apoi în 2.1:

```cpp run
#define TARIE 0.1

float loc = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float eroare = 100 - loc;
  loc = loc + eroare * TARIE;
  Serial.println(loc);
  delay(300);
}
```

Cu 0.1 se târăște. Cu 1.8 sare peste țintă, apoi înapoi, apoi iar peste ea, de fiecare dată ceva
mai puțin. Cu 2.1 fiecare salt e mai mare decât cel dinainte, și nu se termină niciodată.

### De ce nu se poate opri pur și simplu?

Pentru că lumea e lentă. Motoarele lui Dusty au nevoie de o clipă ca să accelereze și de o clipă
ca să încetinească. În lecția asta, giroscopul e întrebat de patru ori pe secundă, iar între două
întrebări Dusty e orb. Când programul tău aude „ai ajuns”, Dusty a trecut deja de locul acela.

Cu cât te uiți mai des, cu atât poți corecta mai tare. De patru ori pe secundă nu e des, și e așa
cu un scop: aici se vede bine cum tremură.

### Cum găsesc inginerii numărul?

Încearcă. Serios. Începe cu un număr mic și dublează-l până când mașina începe să tremure. Apoi
întoarce-te cam la jumătate. Există cărți despre metode mai bune, și cei mai mulți oameni tot așa
fac.

---

## Misiune: Rotește-te și rămâi

Rotește-te pe loc **90 de grade** spre dreapta, cu un regulator P: cu cât eroarea e mai mare, cu
atât rotirea e mai rapidă. Aici nu mergi înainte, doar te rotești.

La trei secunde după ce începe rotirea, adică la secunda 4 a rulării, Dusty trebuie să fie acolo.
De atunci încolo poate greși cu cel mult **3 grade**, și nu are voie să tremure.

Scheletul din `loop` se uită de patru ori pe secundă. Lasă-l așa și găsește o tărie bună.

**Rezultat așteptat**

Dusty se întoarce spre dreapta, încetinește singur și se oprește la 90.

```found-in
Cineva a trebuit să găsească numărul acesta pentru fiecare mașină care se mișcă singură.
- printer: Capul unei imprimante 3D tremură dacă regulatorul e prea tare, și vezi valuri pe piesă.
- camera: O cameră care se ține singură nemișcată începe să tremure dacă o reglezi prea tare.
- door: Amortizorul unei uși are un șurub pentru asta: prea slab, și ușa rămâne deschisă, prea tare, și se trântește.
```
