void drive(int left, int right, long howLong) {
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
  pinMode(13, OUTPUT);
  drive(220, 220, 3864);
  drive(120, -120, 1631);
  drive(220, 220, 2576);
  for (int i = 0; i < 6; i++) {
    digitalWrite(13, i % 2 == 0);
    delay(200);
  }
}

void loop() {
}
