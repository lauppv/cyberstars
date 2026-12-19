```cpp
#define LIGHT A0
#define LED 13
#define DARK 300
#define BRIGHT 400
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  int reading = analogRead(LIGHT);
  if (reading < DARK) {
    drive(0, 0);
    digitalWrite(LED, HIGH);
  } else if (reading > BRIGHT) {
    digitalWrite(LED, LOW);
    drive(200, 200);
  }
  delay(100);
}
```
