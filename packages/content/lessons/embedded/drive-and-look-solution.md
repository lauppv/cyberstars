```cpp
#define TRIG 9
#define ECHO 10
#define LED 13

unsigned long lastBlink = 0;
unsigned long lastLook = 0;

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void blink() {
  if (millis() - lastBlink >= 250) {
    lastBlink = lastBlink + 250;
    digitalWrite(LED, !digitalRead(LED));
  }
}

void look() {
  if (millis() - lastLook >= 50) {
    lastLook = millis();
    if (distance() < 30) {
      drive(0, 0);
    } else {
      drive(150, 150);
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
  blink();
  look();
}
```
