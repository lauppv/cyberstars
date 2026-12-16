void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
}

void loop() {
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 75 * 255L / 100);
  analogWrite(6, 25 * 255L / 100);
  delay(100);
}
