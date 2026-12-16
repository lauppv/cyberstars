```cpp
#define BUMPER 8

void driveSlowly() {
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
}

void stopWheels() {
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(BUMPER) == LOW) {
    stopWheels();
  } else {
    driveSlowly();
  }
}
```
