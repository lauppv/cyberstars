void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
}

void loop() {
  digitalWrite(7, HIGH);
  analogWrite(5, 180);
  analogWrite(6, 180);
  delay(2000);
  digitalWrite(7, LOW);
  delay(1000);
}
