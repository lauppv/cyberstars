```cpp
#define SENZOR_LINIE A3
#define GRANITA 512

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
  Serial.begin(9600);

  mergi(100, 100);
  while (analogRead(SENZOR_LINIE) < GRANITA) {
  }
  mergi(0, 0);
  Serial.println("Am gasit-o");
}

void loop() {
}
```
