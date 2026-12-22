```cpp
#define LED 13
// Jumatate de baterie: 1200. Cipul consuma 15 * 20 = 300, drumul 800 * 1 = 800.
// Raman 100 pentru lampa: 100 / 15 = 6.6 secunde de lumina, in 19 sclipiri.
#define SCLIPIRE 345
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

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  mergi(255, 255);
  delay(1000);
  mergi(0, 0);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(SCLIPIRE);
  digitalWrite(LED, LOW);
  delay(1000 - SCLIPIRE);
}
```
