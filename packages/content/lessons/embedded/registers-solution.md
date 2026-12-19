```cpp
#define LED_BIT 5
#define BUMPER 8
#define BUMPER_BIT 0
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
  pinMode(BUMPER, INPUT_PULLUP);
  DDRB |= (1 << LED_BIT);
  drive(70, 70);
}

void loop() {
  PORTB |= (1 << LED_BIT);
  PORTB &= ~(1 << LED_BIT);
  if ((PINB & (1 << BUMPER_BIT)) == 0) {
    drive(0, 0);
  }
  delayMicroseconds(100);
}
```
