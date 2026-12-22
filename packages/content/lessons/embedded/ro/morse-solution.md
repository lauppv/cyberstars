```cpp
#define LED 13

void clipeste(int catTimp) {
  digitalWrite(LED, HIGH);
  inainte();
  delay(catTimp);
  digitalWrite(LED, LOW);
  opreste();
  delay(200);
}

void setup() {
  pinMode(LED, OUTPUT);

  clipeste(600);
  clipeste(600);
  clipeste(600);
  delay(400);

  clipeste(600);
  clipeste(200);
  clipeste(600);
}

void loop() {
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
