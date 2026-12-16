void setup() {
  DDRB |= (1 << 5);
}

void loop() {
  PORTB |= (1 << 5);
  delayMicroseconds(50);
  PORTB &= ~(1 << 5);
  delayMicroseconds(50);
}
