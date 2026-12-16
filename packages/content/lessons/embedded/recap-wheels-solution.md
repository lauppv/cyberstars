```cpp
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6
#define LED 13

void drive(int left, int right) {
  left = constrain(left, -255, 255);
  right = constrain(right, -255, 255);
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, abs(left));
  analogWrite(RIGHT_SPEED, abs(right));
}

void halt() {
  drive(0, 0);
  delay(400);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);

  drive(200, 200);       // 0.71 m/s, three metres
  delay(4250);
  halt();
  drive(100, -100);      // 46 degrees a second, 90 degrees
  delay(1957);
  halt();
  drive(200, 200);       // two metres
  delay(2830);
  halt();

  for (int i = 0; i < 3; i++) {
    digitalWrite(LED, HIGH);
    delay(200);
    digitalWrite(LED, LOW);
    delay(200);
  }
}

void loop() {
}
```
