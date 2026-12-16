```cpp
#define TRIG 9
#define ECHO 10
#define LED 13

enum State { DRIVING, BACKING, TURNING };
State state = DRIVING;
unsigned long since = 0;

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

void go(State next) {
  state = next;
  since = millis();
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
  unsigned long here = millis() - since;

  switch (state) {
    case DRIVING:
      drive(150, 150);
      if (distance() < 35) go(BACKING);
      break;

    case BACKING:
      drive(-150, -150);
      digitalWrite(LED, HIGH);
      if (here >= 1000) {
        digitalWrite(LED, LOW);
        go(TURNING);
      }
      break;

    case TURNING:
      drive(100, -100);
      if (here >= 1957) go(DRIVING);
      break;
  }
  delay(20);
}
```
