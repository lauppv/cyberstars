```cpp
#define BUTON 12
#define LED 13
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

unsigned long ultimaClipire = 0;
bool aprins = false;

int stare = HIGH;
unsigned long schimbatLa = 0;
int apasari = 0;
bool merge = false;

void clipeste() {
  if (millis() - ultimaClipire >= 500) {
    ultimaClipire = millis();
    aprins = !aprins;
    digitalWrite(LED, aprins);
  }
}

void buton() {
  int vazut = digitalRead(BUTON);
  if (vazut != stare && millis() - schimbatLa >= 20) {
    stare = vazut;
    schimbatLa = millis();
    if (stare == LOW) {
      apasari++;
      Serial.print("Apasari: ");
      Serial.println(apasari);
      merge = !merge;
      if (merge) {
        mergi(150, 150);
      } else {
        mergi(0, 0);
      }
    }
  }
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  clipeste();
  buton();
}
```
