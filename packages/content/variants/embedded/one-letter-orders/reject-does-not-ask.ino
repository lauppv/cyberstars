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
  char c = Serial.read();
  switch (c) {
    case 'F': go(true, 100); delay(500); break;
    case 'B': go(false, 100); delay(500); break;
    default: go(true, 0);
  }
}
