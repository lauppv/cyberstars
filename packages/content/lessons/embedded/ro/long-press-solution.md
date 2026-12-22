```cpp
#define BUTON 12

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
}

void loop() {
  int tinut = 0;
  while (digitalRead(BUTON) == LOW) {
    delay(10);
    tinut = tinut + 10;
  }

  if (tinut >= 500) {
    inapoi();
    delay(500);
    opreste();
  } else if (tinut > 30) {
    inainte();
    delay(500);
    opreste();
  }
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
