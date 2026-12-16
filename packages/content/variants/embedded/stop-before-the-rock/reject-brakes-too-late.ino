#define TRIG 9
#define ECHO 10

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  int power = distance() < 5 ? 0 : 150;
  analogWrite(5, power);
  analogWrite(6, power);
  delay(50);
}
