```cpp
#define ROATA_STANGA 2
#define CM_PE_PULS 4.08

volatile int pulsuri = 0;
int pulsuriAtunci = 0;
unsigned long ultima = 0;

void numara() {
  pulsuri++;
}

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(ROATA_STANGA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);
  Serial.begin(9600);

  mergi(100, 100);
}

void loop() {
  if (millis() >= 4000) {
    mergi(200, 200);
  }

  if (millis() - ultima >= 1000) {
    ultima = ultima + 1000;
    int acum = pulsuri;
    Serial.println((acum - pulsuriAtunci) * CM_PE_PULS);
    pulsuriAtunci = acum;
  }
}
```
