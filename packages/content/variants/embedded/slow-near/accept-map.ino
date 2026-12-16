#define TRIG 9
#define ECHO 10

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long cm = pulseIn(ECHO, HIGH) / 58;
  long power = map(cm, 20, 80, 0, 180);
  if (power > 200) power = 200;
  if (power < 0) power = 0;
  analogWrite(5, power);
  analogWrite(6, power);
  delay(50);
}
