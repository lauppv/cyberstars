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
  Serial.begin(9600);
}
void loop() {
  if (found) return;
  drive(100, 100);
  if (analogRead(A3) > 400) {
    found = true;
    drive(0, 0);
    Serial.println("Found it");
  }
}
