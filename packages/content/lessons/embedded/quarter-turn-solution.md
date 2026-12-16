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
  digitalWrite(RIGHT_DIR, LOW);
  power(100);
  delay(1957);
  power(0);
  delay(300);

  digitalWrite(RIGHT_DIR, HIGH);
  power(100);
  delay(2830);
  power(0);
}

void loop() {
}
```
