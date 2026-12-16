void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  for (int p = 0; p < 256; p++) {
    analogWrite(5, p);
    analogWrite(6, p);
    delayMicroseconds(7800);
  }
  delay(1000);
  for (int p = 255; p >= 0; p--) {
    analogWrite(5, p);
    analogWrite(6, p);
    delayMicroseconds(7800);
  }
}

void loop() {
}
