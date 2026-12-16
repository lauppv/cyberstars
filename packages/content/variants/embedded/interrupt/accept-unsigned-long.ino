volatile unsigned long l, r;

void setup() {
  Serial.begin(9600);
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(0, [] { l++; }, RISING);
  attachInterrupt(1, [] { r++; }, RISING);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 180);
  analogWrite(6, 90);
  delay(3000);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(1000);
  Serial.println("Left: " + String(l));
  Serial.println("Right: " + String(r));
}

void loop() {
}
