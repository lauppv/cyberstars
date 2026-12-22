```cpp
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Clipirea lenta a inceput");
  inapoi();
}

void loop() {
  digitalWrite(LED, HIGH);
  Serial.println("Lumina aprinsa");
  delay(1000);
  digitalWrite(LED, LOW);
  Serial.println("Lumina stinsa");
  delay(1000);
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
