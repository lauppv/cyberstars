```cpp
enum State { FORWARD, TURN, FORWARD_AGAIN, DONE };
State state = FORWARD;
unsigned long since = 0;

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void go(State next) {
  state = next;
  since = millis();
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
}

void loop() {
  unsigned long here = millis() - since;

  switch (state) {
    case FORWARD:
      drive(150, 150);
      if (here >= 2000) go(TURN);
      break;

    case TURN:
      drive(100, -100);
      if (here >= 1957) go(FORWARD_AGAIN);
      break;

    case FORWARD_AGAIN:
      drive(150, 150);
      if (here >= 2000) go(DONE);
      break;

    case DONE:
      drive(0, 0);
      break;
  }
}
```
