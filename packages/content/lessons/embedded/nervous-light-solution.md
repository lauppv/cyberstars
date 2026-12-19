```cpp
#define LIGHT A0
#define LED 13
#define ON_BELOW 300
#define OFF_ABOVE 400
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

bool on = false;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  int reading = analogRead(LIGHT);
  if (on && reading > OFF_ABOVE) {
    on = false;
  } else if (!on && reading < ON_BELOW) {
    on = true;
  }
  digitalWrite(LED, on);
  if (on) {
    drive(0, 0);
  } else {
    drive(200, 200);
  }
  delay(100);
}
```
