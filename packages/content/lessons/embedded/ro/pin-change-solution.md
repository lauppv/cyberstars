```cpp
#define BUTON 12

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

ISR(PCINT0_vect) {
  if (digitalRead(BUTON) == LOW) {
    mergi(0, 0);
  }
}

void treabaLunga() {
  delay(3000);
  Serial.println("Treaba gata");
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);

  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);

  mergi(120, 120);
}

void loop() {
  treabaLunga();
}
```
