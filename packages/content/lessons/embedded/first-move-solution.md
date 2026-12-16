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
  digitalWrite(RIGHT_DIR, HIGH);
  digitalWrite(LEFT_SPEED, HIGH);
  digitalWrite(RIGHT_SPEED, HIGH);
  delay(2000);
  digitalWrite(LEFT_SPEED, LOW);
  digitalWrite(RIGHT_SPEED, LOW);
}

void loop() {
}
```
