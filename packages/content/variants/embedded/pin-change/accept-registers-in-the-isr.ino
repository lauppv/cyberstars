ISR(PCINT0_vect) {
  if (!(PINB & (1 << 4))) {
    digitalWrite(5, LOW);
    digitalWrite(6, LOW);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  PCMSK0 = B00010000;
  PCICR = B00000001;
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 120);
  analogWrite(6, 120);
}

void loop() {
  delay(3000);
  Serial.println("Job done");
}
