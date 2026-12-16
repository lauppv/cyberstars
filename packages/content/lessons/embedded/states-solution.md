```cpp
#define TRIG 9
#define ECHO 10
#define BUTTON 12
#define LED 13

enum State { WAITING, DRIVING, ARRIVED };
State state = WAITING;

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

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  switch (state) {
    case WAITING:
      if (digitalRead(BUTTON) == LOW) {
        state = DRIVING;
      }
      break;

    case DRIVING:
      drive(150, 150);
      if (distance() < 40) {
        state = ARRIVED;
      }
      delay(40);
      break;

    case ARRIVED:
      drive(0, 0);
      digitalWrite(LED, HIGH);
      break;
  }
}
```
