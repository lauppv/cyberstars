```cpp
#include <avr/sleep.h>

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

void nap(unsigned long ms) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    sleep_mode();
  }
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  set_sleep_mode(SLEEP_MODE_IDLE);

  drive(200, 200);
  nap(1000);
  drive(0, 0);
}

void loop() {
  digitalWrite(LED, HIGH);
  nap(100);
  digitalWrite(LED, LOW);
  nap(900);
}
```
