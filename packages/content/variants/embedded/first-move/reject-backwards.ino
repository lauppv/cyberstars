void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(5, HIGH);
  digitalWrite(6, HIGH);
  delay(2000);
  digitalWrite(5, LOW);
  digitalWrite(6, LOW);
}

void loop() {
}
