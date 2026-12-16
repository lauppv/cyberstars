void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
}
void loop() {
  int e = analogRead(A3) - 512;
  int p = abs(e) > 250 ? 30 : 140;
  drive(p + e / 4, p - e / 4);
}
