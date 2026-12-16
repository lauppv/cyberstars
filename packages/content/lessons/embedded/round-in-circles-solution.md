```cpp
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);

  digitalWrite(LEFT_DIR, HIGH);
  analogWrite(LEFT_SPEED, 170);

  digitalWrite(RIGHT_DIR, HIGH);
  analogWrite(RIGHT_SPEED, 170);

  delay(3000);
  analogWrite(LEFT_SPEED, 0);
  analogWrite(RIGHT_SPEED, 0);
}

void loop() {
}
```
