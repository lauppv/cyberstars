void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 200);
  analogWrite(6, 60);
  delay(6000);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
