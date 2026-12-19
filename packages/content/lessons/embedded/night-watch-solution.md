```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

#define HEAT A1
#define BUMPER 8
#define BUTTON 12
#define LED 13
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

int visits = 0;
bool wasPressed = false;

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

ISR(PCINT0_vect) {
}

float temperature() {
  float volts = analogRead(HEAT) * 5.0 / 1023;
  return (volts - 0.5) * 100;
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);

  drive(70, 70);
  while (digitalRead(BUMPER) == HIGH) {
  }
  drive(0, 0);
}

void loop() {
  sleepOneSecond();
  delay(20);    // the button bounces

  bool pressed = digitalRead(BUTTON) == LOW;
  if (pressed && !wasPressed) {
    visits++;
    Serial.print("Visit ");
    Serial.print(visits);
    Serial.print(": ");
    Serial.println(temperature(), 0);
    Serial.flush();
  }
  wasPressed = pressed;

  if (temperature() < -30) {
    digitalWrite(LED, HIGH);
  }
  if (temperature() > -25) {
    digitalWrite(LED, LOW);
  }
}
```
