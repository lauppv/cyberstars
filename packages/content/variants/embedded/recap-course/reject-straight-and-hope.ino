void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}
bool found = false;
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
}
void loop() {
  int seen = analogRead(A3);
  if (seen > 500) found = true;
  float s = found ? (seen - 512) * 0.22 : 0;
  drive(100 + s, 100 - s);
}
