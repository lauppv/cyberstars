```cpp
#define LINE_SENSOR A3
#define BORDER 512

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
  Serial.begin(9600);

  drive(100, 100);
  while (analogRead(LINE_SENSOR) < BORDER) {
  }
  drive(0, 0);
  Serial.println("Found it");
}

void loop() {
}
```
