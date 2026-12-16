volatile int pulses = 0;

void count() {
  pulses++;
}

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
}

volatile bool hit = false;

ISR(PCINT0_vect) {
  if (digitalRead(12) == LOW) {
    hit = true;
    drive(0, 0);
  }
}

void move(int left, int right, int howMany) {
  pulses = 0;
  hit = false;
  drive(left, right);
  while (pulses < howMany && !hit) {
  }
  drive(0, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
  for (int side = 0; side < 4; side++) {
    move(150, 150, 22);
    move(100, -100, 16);
  }
}

void loop() {
}
