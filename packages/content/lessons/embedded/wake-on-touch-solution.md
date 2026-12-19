```cpp
#include <avr/sleep.h>

#define BUTTON 12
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

ISR(PCINT0_vect) {
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);

  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  sleep_mode();
  delay(20);

  if (digitalRead(BUTTON) == LOW) {
    Serial.println("I am fine");
    digitalWrite(LED, HIGH);
    drive(150, 150);
    delay(500);
    drive(0, 0);
    digitalWrite(LED, LOW);
  }
}
```
