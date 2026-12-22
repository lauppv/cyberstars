```cpp
#define BUTON 12

int anterior = HIGH;
bool merge = false;

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(BUTON) != anterior) {
    delay(20);
    int acum = digitalRead(BUTON);
    if (anterior == HIGH && acum == LOW) {
      merge = !merge;
      if (merge) {
        inainte();
      } else {
        opreste();
      }
    }
    anterior = acum;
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
