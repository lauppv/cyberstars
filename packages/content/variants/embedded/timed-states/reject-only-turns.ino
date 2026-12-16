long cm() {
  digitalWrite(9, HIGH);
  delayMicroseconds(10);
  digitalWrite(9, LOW);
  return pulseIn(10, HIGH) / 58;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, INPUT);
  pinMode(13, OUTPUT);
  digitalWrite(4, HIGH);
}

void loop() {
  bool near = cm() < 35;
  digitalWrite(7, !near);
  analogWrite(5, near ? 100 : 150);
  analogWrite(6, near ? 100 : 150);
  delay(near ? 1957 : 30);
}
