void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  analogWrite(5, 128);
  analogWrite(6, 128);
  delay(1530);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
