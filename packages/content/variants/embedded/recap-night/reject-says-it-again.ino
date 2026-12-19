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

int n = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  drive(70, 70);
  while (digitalRead(8) == HIGH) {
  }
  drive(0, 0);
}

void loop() {
  sleepOneSecond();
  n++;
  if (analogRead(A0) > 512) {
    digitalWrite(13, HIGH);
    Serial.println("Good morning");
  } else if (n % 5 == 0) {
    Serial.println(analogRead(A1) * 500.0 / 1023 - 50, 0);
  }
  Serial.flush();
}
