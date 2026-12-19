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

volatile bool bell = false;

ISR(PCINT0_vect) {
  bell = true;
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  PCMSK0 = 1 << 4;
  PCICR = 1;
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  if (bell) {
    delay(15);
    bell = false;
    if (!(PINB & (1 << 4))) {
      digitalWrite(13, HIGH);
      Serial.println("I am fine");
      Serial.flush();
      drive(150, 150);
      delay(490);
      drive(0, 0);
      digitalWrite(13, LOW);
    }
  }
  sleep_mode();
}
