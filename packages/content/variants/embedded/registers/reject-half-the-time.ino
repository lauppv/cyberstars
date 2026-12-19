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
  pinMode(8, INPUT_PULLUP);
  DDRB |= (1 << 5);
  drive(70, 70);
}

void loop() {
  PORTB |= (1 << 5);
  delayMicroseconds(50);
  PORTB &= ~(1 << 5);
  if ((PINB & (1 << 0)) == 0) {
    drive(0, 0);
  }
  delayMicroseconds(50);
}
