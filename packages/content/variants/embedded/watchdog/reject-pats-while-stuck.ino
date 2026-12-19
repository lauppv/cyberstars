#include <avr/wdt.h>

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

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  drive(0, 0);
  Serial.begin(9600);
  Serial.println("Start");
  wdt_enable(WDTO_2S);
}

void loop() {
  Serial.println("Clear?");
  while (Serial.available() == 0) {
    wdt_reset();
  }

  while (Serial.available() > 0) {
    Serial.read();
    delay(5);
  }
  drive(150, 150);
  delay(1000);
  wdt_reset();
}
