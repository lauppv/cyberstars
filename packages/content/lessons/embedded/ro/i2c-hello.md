```message
Ines: Am montat ceva nou și sunt foarte mândră de asta. Simte când se întoarce Dusty și simte când se înclină. Are doar două fire și vorbește propria lui limbă.
Omar: Înainte să plece cu ea, poate Dusty să verifice dacă piesa chiar e acolo? Săptămâna trecută s-a desprins un fir și nu a observat nimeni o zi întreagă.
```

Piesa nouă e un **giroscop**. Are și telefonul tău unul. Așa știe un telefon cum îl ții în
mână.

```wiring
A4 <-> SDA
A5 -> SCL
```

Senzorii pe care îi știi răspund cu o tensiune sau cu un puls. Acesta e el însuși un mic
calculator. Îi pui o întrebare în numere, iar el îți răspunde în numere. Limba se numește
**I2C** și o vorbesc multe piese: ceasuri, ecrane, busole.

### O stradă, multe case

I2C are nevoie de doar două fire, iar multe piese pot sta pe aceleași două. Atunci de unde
știe una că vorbești cu ea, nu cu vecina ei? Fiecare piesă are o **adresă**, ca o casă pe o
stradă. Strigi adresa și răspunde doar cine locuiește acolo. Giroscopul lui Dusty locuiește
la `0x42`.

`0x` spune că numărul e scris în **hexazecimal**, un fel de a număra cu 16 cifre, în care
după 9 vin literele de la A la F. Inginerii îl adoră, pentru că două astfel de cifre fac
exact un byte. Pentru tine e doar alt fel de a scrie un număr. `0x42` e 66.

Hai să mergem pe toată strada și să sunăm la fiecare ușă:

```cpp run gyro
#include <Wire.h>

void setup() {
  Serial.begin(9600);
  Wire.begin();

  for (int adresa = 1; adresa < 127; adresa++) {
    Wire.beginTransmission(adresa);
    if (Wire.endTransmission() == 0) {
      Serial.print("Cineva locuieste la 0x");
      Serial.println(adresa, HEX);
    }
  }
}

void loop() {
}
```

`Wire` e biblioteca pentru I2C. `endTransmission` îți dă 0 când a răspuns cineva. Când o
piesă nouă nu merge, programul acesta mic e primul lucru pe care îl rulează un inginer. Dacă
nu răspunde nimeni, firul e de vină și poți să nu mai cauți în cod.

### Un dulap cu sertare

În interiorul piesei, numerele stau în **registre**. Știi cuvântul de la pini. Gândește-te
la un dulap cu sertare numerotate. În sertarul 1 stă cât de repede se întoarce Dusty, în
sertarul 7 cât de mult se înclină. Spui ce sertar vrei, apoi ceri ce e în el:

```cpp
Wire.beginTransmission(0x42);   // cu tine vorbesc
Wire.write(0x01);               // sertarul 1, te rog
Wire.endTransmission();

Wire.requestFrom(0x42, 1);      // acum da-mi un byte
int valoare = Wire.read();
```

Aceleași cinci linii merg pentru orice piesă I2C din lume. Se schimbă doar adresa și
sertarul. Cel mai bine faci din ele o funcție.

### Cine ești?

Sertarul 0 e special la multe piese. Ține un număr fix, care nu se schimbă niciodată, un fel
de etichetă cu numele. În documentație se numește `WHO_AM_I` („cine sunt eu”). De ce ai citi
ceva ce nu se schimbă niciodată? Pentru că știi ce trebuie să iasă. Dacă e corect, atunci și
firele, și adresa, și codul tău sunt corecte. E un „Alo, baza” al fiecărei piese noi.

Și dacă un fir s-a desprins? Atunci nu răspunde nimeni, iar byte-ul pe care îl citești e
`FF`, cu toți cei opt biți pe 1. Asta nu e o etichetă cu nume. Un rover atent verifică
înainte să se miște.

---

## Misiune: Cine ești?

Programul tău are deja funcția `mergi()` din Partea 3.

Citește registrul **0** al giroscopului și trimite ce e în el, o singură dată, în
hexazecimal:

```text
Giroscop: 52
```

`Serial.println(x, HEX)` scrie un număr în hexazecimal. Documentația lui Ines spune că
eticheta giroscopului ei e `0x52`, adică `ETICHETA_NUME` de la începutul programului tău.

- Dacă citești eticheta, Dusty pornește cu `mergi(200, 200)`.
- Dacă citești orice altceva, un fir s-a desprins, iar Dusty rămâne unde e.

**Rezultat așteptat**

Apare eticheta giroscopului lui Ines, iar Dusty pornește. Cu un fir desprins, spune `FF` și
nu se mișcă.

```found-in
I2C leagă piesele mici din aproape orice lucru cu ecran.
- phone: Într-un telefon, senzorii de lumină, de rotire și busola împart câteva fire.
- watch: Un cip de ceas ține ora prin I2C, chiar și când ceasul doarme.
- tv: Un calculator întreabă un ecran nou cine e, prin două fire ca acestea.
```
