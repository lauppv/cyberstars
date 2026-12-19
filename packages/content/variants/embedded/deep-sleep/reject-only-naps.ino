#include <avr/sleep.h>
#include <avr/wdt.h>

#define LED 13
#define NIGHT 15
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

int n = 0;

void nap(unsigned long ms) {
  unsigned long s = millis();
  while (millis() - s < ms) sleep_mode();
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  set_sleep_mode(SLEEP_MODE_IDLE);
}

void loop() {
  if (n >= NIGHT) {
    drive(200, 200);
    return;
  }
  nap(1000);
  if (++n % 5 == 0) Serial.println(n);
  digitalWrite(LED, HIGH);
  nap(20);
  digitalWrite(LED, LOW);
}
