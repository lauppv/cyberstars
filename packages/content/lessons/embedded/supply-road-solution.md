```cpp
#define LINE_SENSOR A3
#define LIGHT A0
#define LED 13
#define EDGE 512
#define DARK 307      // 30 percent
#define BRIGHT 409    // 40 percent

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void followLine() {
  int error = analogRead(LINE_SENSOR) - EDGE;
  float steering = error * 0.25;
  float power = 140 - abs(error) * 0.2;
  drive(power + steering, power - steering);
}

void watchLight() {
  int light = analogRead(LIGHT);
  if (light < DARK) {
    digitalWrite(LED, HIGH);
  }
  if (light > BRIGHT) {
    digitalWrite(LED, LOW);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LED, OUTPUT);
}

void loop() {
  followLine();
  watchLight();
}
```
