#define TRIG 9
#define ECHO 10

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
}

unsigned long cm() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  drive(160, 160);
  while (cm() > 75) delay(30);
  drive(-120, 120);
  while (cm() <= 75) delay(30);
}
