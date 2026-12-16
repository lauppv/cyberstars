void sides(int direction, int power) {
  digitalWrite(4, direction);
  digitalWrite(7, direction);
  analogWrite(5, power);
  analogWrite(6, power);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  sides(HIGH, 255);
  delay(1500);
  sides(HIGH, 0);
  delay(500);
  sides(LOW, 255);
  delay(1500);
  sides(LOW, 0);
}

void loop() {
}
