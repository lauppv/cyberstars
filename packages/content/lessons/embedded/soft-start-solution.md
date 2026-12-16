```cpp
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void power(int value) {
  analogWrite(LEFT_SPEED, value);
  analogWrite(RIGHT_SPEED, value);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  digitalWrite(LEFT_DIR, HIGH);
  digitalWrite(RIGHT_DIR, HIGH);

  for (int p = 0; p <= 255; p = p + 5) {
    power(p);
    delay(39);
  }
  delay(1000);
  for (int p = 255; p >= 0; p = p - 5) {
    power(p);
    delay(39);
  }
}

void loop() {
}
```
