```cpp
#define LINE_SENSOR A3
#define EDGE 512
#define POWER 120
#define STRENGTH 0.2

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
}

void loop() {
  int error = analogRead(LINE_SENSOR) - EDGE;
  float steering = error * STRENGTH;
  drive(POWER + steering, POWER - steering);
}
```
