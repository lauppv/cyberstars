void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  int power = 40 / 100 * 255;
  analogWrite(5, power);
  analogWrite(6, power);
  delay(3000);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
