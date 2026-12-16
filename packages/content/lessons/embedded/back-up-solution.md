```cpp
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void go(int direction, int howLong) {
  digitalWrite(LEFT_DIR, direction);
  digitalWrite(RIGHT_DIR, direction);
  digitalWrite(LEFT_SPEED, HIGH);
  digitalWrite(RIGHT_SPEED, HIGH);
  delay(howLong);
  digitalWrite(LEFT_SPEED, LOW);
  digitalWrite(RIGHT_SPEED, LOW);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);

  go(HIGH, 1500);
  delay(500);
  go(LOW, 1500);
}

void loop() {
}
```
