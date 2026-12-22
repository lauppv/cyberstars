```message
Omar: În dreapta e un zid de stânci și în stânga altul. Dusty trebuie să se întoarcă între ele și nu e loc pentru un cerc.
```

În lecția trecută, o parte era mai rapidă decât cealaltă, iar Dusty mergea în cerc. Cu cât e mai mare
diferența, cu atât e mai mic cercul. Cât de mic poate ajunge?

### Cele două părți trag una împotriva celeilalte

Fă o parte să meargă înainte și cealaltă **înapoi**, cu aceeași putere. Partea stângă trage roverul
înainte, partea dreaptă îl trage înapoi și nu câștigă niciuna. Așa că Dusty nu pleacă nicăieri. Doar
se întoarce, cu mijlocul mereu în același loc. Un tanc face la fel. O mașină nu poate, roțile ei din
față ar trebui să alunece.

- stânga înainte, dreapta înapoi: se întoarce spre dreapta
- stânga înapoi, dreapta înainte: se întoarce spre stânga

Un mod ușor de a ține minte: Dusty se întoarce **în partea opusă** celei care împinge înainte.

```cpp run motors
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);

  digitalWrite(DIR_STANGA, LOW);
  digitalWrite(DIR_DREAPTA, HIGH);
  analogWrite(VITEZA_STANGA, 100);
  analogWrite(VITEZA_DREAPTA, 100);
  delay(1000);
  analogWrite(VITEZA_STANGA, 0);
  analogWrite(VITEZA_DREAPTA, 0);
}

void loop() {
}
```

Acum Dusty se uită puțin spre stânga, ceva mai mult de o optime dintr-o tură întreagă.

### Cât timp trebuie să aștepți?

Nimeni nu îți poate spune pe de rost. Depinde de putere, de mărimea roverului și chiar de teren. Așa
că fă ce fac inginerii: încearcă, privește și schimbă numărul. Rulează cu o secundă. Prea puțin?
Încearcă două. Prea mult? Ceva între ele. Fiecare încercare îți spune mai mult, iar după patru sau
cinci ai ajuns.

Folosește o putere nu prea mare. O întoarcere lentă se oprește mai ușor la momentul potrivit.

---

## Misiune: În cealaltă parte

Întoarce-l pe Dusty **o jumătate de tură**, ca să se uite înapoi, spre locul de unde a venit. Poți
întoarce spre stânga sau spre dreapta, cum vrei. Dusty nu trebuie să plece de pe locul lui, stâncile
sunt aproape.

Nu trebuie să fie perfect. Zece grade în plus sau în minus sunt în regulă.

**Rezultat așteptat**

Dusty se întoarce pe loc, se uită în cealaltă parte și se oprește.

```found-in
Orice are motor pe ambele părți se poate întoarce pe loc.
- robot: Un robot de aspirat se întoarce așa în colțul camerei.
- construction: Excavatoarele pe șenile de metal se întorc cu o șenilă înainte și una înapoi.
- tractor: Unele tractorașe de grădină ocolesc fiecare copac fără să facă un cerc larg.
```
