int state = 0;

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
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  if (state == 0 && digitalRead(12) == LOW) {
    state = 1;
    analogWrite(5, 150);
    analogWrite(6, 150);
  } else if (state == 1 && cm() < 40) {
    state = 2;
    analogWrite(5, 0);
    analogWrite(6, 0);
    digitalWrite(13, HIGH);
  }
  delay(30);
}
