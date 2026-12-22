```cpp
#define LED 13

int bataie = 0;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  inainte();
}

void loop() {
  bataie++;
  digitalWrite(LED, HIGH);
  Serial.print("Bataia ");
  Serial.println(bataie);
  if (bataie == 5) {
    opreste();
  }
  delay(200);
  digitalWrite(LED, LOW);
  delay(800);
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
