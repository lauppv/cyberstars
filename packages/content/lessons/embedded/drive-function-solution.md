```cpp
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void drive(int left, int right) {
  left = constrain(left, -255, 255);
  right = constrain(right, -255, 255);
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, abs(left));
  analogWrite(RIGHT_SPEED, abs(right));
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);

  drive(200, 200);
  delay(2000);
  drive(0, 0);
  delay(300);

  drive(100, -100);
  delay(1957);
  drive(0, 0);
  delay(300);

  drive(200, 200);
  delay(2000);
  drive(0, 0);
}

void loop() {
}
```
