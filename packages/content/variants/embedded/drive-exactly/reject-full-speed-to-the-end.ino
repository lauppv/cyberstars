volatile int pulses = 0;

void count() {
  pulses++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 255);
  analogWrite(6, 255);
  while (pulses < 49) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
