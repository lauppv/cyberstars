```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

#define LIGHT A0
#define HEAT A1
#define BUMPER 8
#define LED 13
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

int slept = 0;
bool morning = false;

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

ISR(WDT_vect) {
}

void sleepOneSecond() {
  noInterrupts();
  wdt_reset();
  WDTCSR = (1 << WDCE) | (1 << WDE);
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);
  interrupts();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}

int temperature() {
  float volts = analogRead(HEAT) * 5.0 / 1023;
  return round((volts - 0.5) * 100);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);

  drive(70, 70);
  while (digitalRead(BUMPER) == HIGH) {
  }
  drive(0, 0);
}

void loop() {
  sleepOneSecond();
  if (morning) {
    return;
  }

  slept++;
  if (analogRead(LIGHT) > 512) {
    morning = true;
    digitalWrite(LED, HIGH);
    Serial.println("Good morning");
    Serial.flush();
    return;
  }

  if (slept % 5 == 0) {
    Serial.println(temperature());
    Serial.flush();
  }
}
```
