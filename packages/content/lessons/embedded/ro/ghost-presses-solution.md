```cpp
#define BUTON 12
#define LED 13

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  if (digitalRead(BUTON) == LOW) {
    digitalWrite(LED, HIGH);
    inainte();
  } else {
    digitalWrite(LED, LOW);
    opreste();
  }
  delay(20);
}

// Rotile lui Dusty, din prima lectie

void inainte() {
  roti(HIGH, HIGH);
}

void inapoi() {
  roti(LOW, HIGH);
}

void opreste() {
  roti(LOW, LOW);
}

void roti(int directie, int putere) {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, directie);
  digitalWrite(7, directie);
  digitalWrite(5, putere);
  digitalWrite(6, putere);
}
```
