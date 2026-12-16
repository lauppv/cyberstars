void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 40);
  analogWrite(6, 40);
  delay(3000);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
