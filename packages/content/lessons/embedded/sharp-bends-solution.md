```cpp
#define LINE_SENSOR A3
#define EDGE 512
#define FULL_POWER 150
#define STRENGTH 0.2
#define BRAKE 0.3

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
  float power = FULL_POWER - abs(error) * BRAKE;
  drive(power + steering, power - steering);
}
```
