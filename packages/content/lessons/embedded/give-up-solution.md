```cpp
#define BUTTON 12

enum State { WAITING, DRIVING, DONE };
State state = WAITING;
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
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long here = millis() - since;

  switch (state) {
    case WAITING:
      if (digitalRead(BUTTON) == LOW) {
        Serial.println("Started by hand");
        go(DRIVING);
      } else if (here >= 5000) {
        Serial.println("Started alone");
        go(DRIVING);
      }
      break;

    case DRIVING:
      drive(255, 255);
      if (here >= 2000) go(DONE);
      break;

    case DONE:
      drive(0, 0);
      break;
  }
}
```
