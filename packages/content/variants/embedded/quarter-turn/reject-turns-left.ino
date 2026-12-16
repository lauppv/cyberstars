void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(7, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 100);
  delay(1957);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(300);
  digitalWrite(4, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 100);
  delay(2830);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
