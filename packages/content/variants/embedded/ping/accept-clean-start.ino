const int trig = 9;

void setup() {
  pinMode(trig, OUTPUT);
  pinMode(10, INPUT);
  digitalWrite(trig, LOW);
}

void loop() {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(15);
  digitalWrite(trig, LOW);
  delay(99);
}
