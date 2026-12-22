```cpp
#define ROATA_STANGA 2
#define ROATA_DREAPTA 3

volatile int pulsuriStanga = 0;
volatile int pulsuriDreapta = 0;

void numaraStanga() {
  pulsuriStanga++;
}

void numaraDreapta() {
  pulsuriDreapta++;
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
  pinMode(ROATA_DREAPTA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numaraStanga, RISING);
  attachInterrupt(digitalPinToInterrupt(ROATA_DREAPTA), numaraDreapta, RISING);
  Serial.begin(9600);

  mergi(180, 90);
  delay(3000);
  mergi(0, 0);
  delay(1000);

  Serial.print("Stanga: ");
  Serial.println(pulsuriStanga);
  Serial.print("Dreapta: ");
  Serial.println(pulsuriDreapta);
}

void loop() {
}
```
