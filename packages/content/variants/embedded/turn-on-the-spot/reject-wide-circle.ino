void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 128);
  delay(6100);
  analogWrite(5, 0);
}

void loop() {
}
