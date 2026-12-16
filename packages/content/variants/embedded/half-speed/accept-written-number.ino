void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 102);
  analogWrite(6, 102);
  delay(3000);
  digitalWrite(5, LOW);
  digitalWrite(6, LOW);
}

void loop() {
}
