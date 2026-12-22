```cpp
#define LED 13

int numarSemnal = 0;

void clipeste() {
  digitalWrite(LED, HIGH);
  delay(100);
  digitalWrite(LED, LOW);
  delay(100);
}

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Dusty a aterizat");
  Serial.println("Baterie: 94%");
}

void loop() {
  numarSemnal++;
  Serial.print("Semnal ");
  Serial.println(numarSemnal);

  if (numarSemnal == 1) {
    inainte();
  }
  if (numarSemnal == 3) {
    inapoi();
  }
  if (numarSemnal == 5) {
    opreste();
  }

  clipeste();
  clipeste();
  clipeste();
  delay(1400);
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
