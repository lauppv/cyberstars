```cpp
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
}

void loop() {
  if (Serial.available() > 0) {
    char order = Serial.read();
    switch (order) {
      case 'F':
        drive(100, 100);
        break;
      case 'B':
        drive(-100, -100);
        break;
      case 'S':
        drive(0, 0);
        break;
    }
  }
}
```
