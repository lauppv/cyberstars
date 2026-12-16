void drive(int left, int right, long howLong) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
  delay(howLong);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(13, OUTPUT);
  drive(200, 200, 4250);
  drive(100, -100, 1957);
  drive(200, 200, 2830);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(200);
  digitalWrite(13, LOW);
  delay(200);
}
