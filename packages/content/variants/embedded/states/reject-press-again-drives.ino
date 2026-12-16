long cm() {
  digitalWrite(9, HIGH);
  delayMicroseconds(10);
  digitalWrite(9, LOW);
  return pulseIn(10, HIGH) / 58;
}

bool driving = false;

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, INPUT);
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  if (digitalRead(12) == LOW) {
    driving = true;
    analogWrite(5, 150);
    analogWrite(6, 150);
    delay(100);
  }
  if (driving && cm() < 40) {
    driving = false;
    analogWrite(5, 0);
    analogWrite(6, 0);
    digitalWrite(13, HIGH);
  }
  delay(30);
}
