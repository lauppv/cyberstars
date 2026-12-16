void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  Serial.begin(9600);
}

void go(bool forward, int power) {
  digitalWrite(4, forward);
  digitalWrite(7, forward);
  analogWrite(5, power);
  analogWrite(6, power);
}

void loop() {
  if (Serial.available() > 0) {
    char c = Serial.read();
    if (c == 'F') go(true, 100);
    else if (c == 'B') go(false, 100);
    else go(true, 0);
  }
}
