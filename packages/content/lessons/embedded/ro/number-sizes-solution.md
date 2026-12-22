```cpp
void setup() {
  Serial.begin(9600);
  long distanta = 7200;
  long timp = distanta * 1000 / 900;
  Serial.print("Merg ");
  Serial.print(timp);
  Serial.println(" ms");

  inainte();
  delay(timp);
  opreste();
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
