unsigned long since = 0;
int state = 0;

long cm() {
  digitalWrite(9, HIGH);
  delayMicroseconds(10);
  digitalWrite(9, LOW);
  return pulseIn(10, HIGH) / 58;
}

void drive(int l, int r) {
  digitalWrite(4, l > 0);
  digitalWrite(7, r > 0);
  analogWrite(5, abs(l));
  analogWrite(6, abs(r));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, INPUT);
  pinMode(13, OUTPUT);
}

void loop() {
  unsigned long here = millis() - since;
  digitalWrite(13, state == 1);
  switch (state) {
    case 0: drive(150, 150); if (cm() < 35) state = 1; break;
    case 1: drive(-150, -150); if (here >= 1000) state = 2; break;
    case 2: drive(100, -100); if (here >= 1957) state = 0; break;
  }
  delay(20);
}
