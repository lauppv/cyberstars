volatile int pulses = 0;

void count() {
  pulses++;
}

void move(int left, int right, int howMany) {
  pulses = 0;
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
  while (pulses < howMany) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  for (int side = 0; side < 4; side++) {
    move(150, 150, 22);
    move(100, -100, 16);
  }
}

void loop() {
}
