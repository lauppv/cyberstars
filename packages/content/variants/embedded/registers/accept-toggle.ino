void setup() {
  DDRB = DDRB | B00100000;
}

void loop() {
  PINB = B00100000;
  PINB = B00100000;
  delayMicroseconds(98);
}
