```cpp
#define LED 13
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

unsigned long lastBlink = 0;
unsigned long lastTurn = 0;
bool on = false;
bool ahead = true;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  drive(150, 150);
}

void loop() {
  unsigned long now = millis();

  if (now - lastBlink >= 250) {
    lastBlink = now;
    on = !on;
    digitalWrite(LED, on);
  }

  if (now - lastTurn >= 2000) {
    lastTurn = now;
    ahead = !ahead;
    if (ahead) {
      drive(150, 150);
    } else {
      drive(-150, -150);
    }
  }
}
```
