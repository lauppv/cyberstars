void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 180);
  analogWrite(6, 90);
}

void loop() {
  unsigned long t = min(millis(), 3000UL);
  if (millis() >= 3000) {
    analogWrite(5, 0);
    analogWrite(6, 0);
  }
  Serial.println(t / 1000.0 * 47.6);
  delay(500);
}
