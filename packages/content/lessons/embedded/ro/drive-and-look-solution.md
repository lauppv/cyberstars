```cpp
#define TRIG 9
#define ECHO 10
#define LED 13

unsigned long ultimaClipire = 0;
unsigned long ultimaPrivire = 0;

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void clipeste() {
  if (millis() - ultimaClipire >= 250) {
    ultimaClipire = ultimaClipire + 250;
    digitalWrite(LED, !digitalRead(LED));
  }
}

void priveste() {
  if (millis() - ultimaPrivire >= 50) {
    ultimaPrivire = millis();
    if (distanta() < 30) {
      mergi(0, 0);
    } else {
      mergi(150, 150);
    }
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  clipeste();
  priveste();
}
```
