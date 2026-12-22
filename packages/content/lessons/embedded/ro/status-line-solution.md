```cpp
int baterie = 87;
int temperatura = -12;
int numarRoti = 6;

void setup() {
  inainte();
  delay(1000);
  inapoi();
  delay(1000);
  opreste();

  Serial.begin(9600);
  Serial.print("Baterie: ");
  Serial.print(baterie);
  Serial.print("%, temperatura: ");
  Serial.print(temperatura);
  Serial.print(" C, roti: ");
  Serial.println(numarRoti);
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
