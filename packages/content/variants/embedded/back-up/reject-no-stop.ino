void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  digitalWrite(5, HIGH);
  digitalWrite(6, HIGH);
  delay(1500);
  digitalWrite(4, LOW);
  digitalWrite(7, LOW);
  delay(1500);
  digitalWrite(5, LOW);
  digitalWrite(6, LOW);
}

void loop() {
}
