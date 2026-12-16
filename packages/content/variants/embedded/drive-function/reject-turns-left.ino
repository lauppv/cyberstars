void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  drive(200, 200);
  delay(2000);
  drive(0, 0);
  delay(300);
  drive(-100, 100);
  delay(1957);
  drive(0, 0);
  delay(300);
  drive(200, 200);
  delay(2000);
  drive(0, 0);
}

void loop() {
}
