```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

#define LED 13
#define NIGHT 15
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

int slept = 0;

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

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (slept < NIGHT) {
    sleepOneSecond();
    slept++;
    if (slept % 5 == 0) {
      Serial.println(slept);
    }
    digitalWrite(LED, HIGH);
    delay(20);
    digitalWrite(LED, LOW);
  } else {
    drive(200, 200);
  }
}
```
