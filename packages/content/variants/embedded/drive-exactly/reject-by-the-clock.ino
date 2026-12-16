void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 150);
  analogWrite(6, 150);
  delay(3778);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
