```cpp
#define TRIG 9
#define ECHO 10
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

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void turnLeft() {
  drive(-100, 100);
  delay(1957);
  drive(0, 0);
  delay(400);
}

void turnRight() {
  drive(100, -100);
  delay(1957);
  drive(0, 0);
  delay(400);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);

  turnLeft();
  long left = distance();
  turnRight();
  turnRight();
  long right = distance();

  if (left > right) {
    turnLeft();
    turnLeft();
  }
  drive(200, 200);
  delay(1417);
  drive(0, 0);
}

void loop() {
}
```
