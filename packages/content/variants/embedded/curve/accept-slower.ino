void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 160);
  analogWrite(6, 87);
  delay(10800);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
