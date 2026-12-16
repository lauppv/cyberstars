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
  Serial.begin(9600);
  drive(100, 100);
  while (analogRead(A3) < 512) {
    delay(500);
  }
  drive(0, 0);
  Serial.println("Found it");
}
void loop() {
}
