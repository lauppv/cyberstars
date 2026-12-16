void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(7, HIGH);
  analogWrite(5, 80);
  analogWrite(6, 80);
  delay(4890);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
