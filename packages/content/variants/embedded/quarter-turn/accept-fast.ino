void drive(int left, int right, int howLong) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
  delay(howLong);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(500);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  drive(200, -200, 979);
  drive(255, 255, 1111);
}

void loop() {
}
