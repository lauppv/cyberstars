volatile int pulses = 0;

void count() {
  pulses++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(3), count, RISING);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 90);
  analogWrite(6, 90);
  while (pulses < 48) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
