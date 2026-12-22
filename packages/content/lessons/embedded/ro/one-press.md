```message
Ines: Exersez pe simulator. Vreau ca Dusty să facă un pas mic la fiecare apăsare a butonului, ca să îl pot parca exact lângă o stâncă. Am apăsat o dată și am ținut degetul pe buton cât m-am uitat la ecran. Dusty a făcut cinci pași, direct în stâncă!
```

O apăsare e scurtă pentru tine și foarte lungă pentru un cip. Cât stă degetul tău pe buton o
zecime de secundă, `loop()` poate rula de o mie de ori sau mai mult. Și de fiecare dată când se
uită, butonul e apăsat. Încearcă. Programul acesta scrie un cuvânt de fiecare dată când găsește
butonul apăsat. Apasă butonul o singură dată, cât poți de repede:

```cpp run button 20s
#define BUTON 12

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTON) == LOW) {
    Serial.println("Apasat");
  }
}
```

Programul acesta întreabă: „**este** apăsat butonul?” Dar Ines se gândește la altă întrebare:
„l-a apăsat cineva **chiar acum**?”

### Caută schimbarea

Gândește-te la un paznic care păzește o ușă. Dacă strigă „ușa e deschisă!” în fiecare secundă,
nu e de mare folos. Un paznic bun ține minte cum era ușa cu o clipă înainte. Era închisă, acum e
deschisă: asta e o veste, iar el o spune o singură dată.

Dusty poate face la fel. Are nevoie de o variabilă care ține minte cum era butonul ultima dată
când s-a uitat:

```signal
caption: Butonul e ținut apăsat mult timp, dar trece de la HIGH la LOW o singură dată
BUTON: HIGH 1s, LOW [2s], HIGH 1s
```

O apăsare începe în momentul în care citirea veche e HIGH și cea nouă e LOW. În electronică,
momentul acesta are un nume: **front** (în engleză, edge). O apăsare lungă are un front la
început și unul la sfârșit, oricât ar dura.

Iată aceeași idee pe altceva. Programul acesta urmărește secundele și spune ceva doar când se
schimbă minutul:

```cpp run 10s
int secunda = 55;
int minut = 0;
int ultimulMinut = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  secunda++;
  minut = secunda / 60;
  if (minut != ultimulMinut) {
    Serial.print("Un minut nou: ");
    Serial.println(minut);
  }
  ultimulMinut = minut;
  delay(1000);
}
```

Ultima parte e ușor de uitat: la sfârșitul fiecărei ture, valoarea nouă devine cea veche. Fără
linia aceea, Dusty ar compara la nesfârșit cu aceeași valoare veche.

---

## Misiune: O apăsare, un pas

De fiecare dată când cineva apasă butonul, Dusty face un pas, în momentul în care începe
apăsarea. Un pas înseamnă `inainte()`, o jumătate de secundă de așteptare și `opreste()`.
Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

O apăsare scurtă dă un pas, și una de trei secunde tot un pas. Când dai drumul butonului, nu se
întâmplă nimic.

**Rezultat așteptat**

Trei apăsări, trei pași, oricât ții butonul apăsat. Dusty se oprește în fața stâncii.

```found-in
Majoritatea butoanelor pe care le folosești zilnic numără apăsarea, nu cât le ții apăsate.
- tv: Apeși butonul pentru canalul următor, iar televizorul urcă un singur canal.
- gamepad: O apăsare pe buton înseamnă o săritură în joc, chiar dacă îl ții apăsat mai departe.
- bus: Apeși butonul de stop din autobuz, iar el sună o singură dată.
```
