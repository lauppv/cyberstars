void side(int dirPin, int speedPin, int speed) {
  if (speed >= 0) {
    digitalWrite(dirPin, HIGH);
    analogWrite(speedPin, speed);
  } else {
    digitalWrite(dirPin, LOW);
    analogWrite(speedPin, -speed);
  }
}

void drive(int left, int right) {
  side(4, 5, left);
  side(7, 6, right);
}

void move(int left, int right, int howLong) {
  drive(left, right);
  delay(howLong);
  drive(0, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  move(200, 200, 2000);
  move(150, -150, 1305);
  move(200, 200, 2000);
}

void loop() {
}
