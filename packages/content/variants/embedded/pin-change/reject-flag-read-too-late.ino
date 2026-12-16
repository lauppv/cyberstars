volatile bool stop = false;

ISR(PCINT0_vect) {
  stop = true;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 120);
  analogWrite(6, 120);
}

void loop() {
  if (stop) {
    analogWrite(5, 0);
    analogWrite(6, 0);
  }
  delay(3000);
  Serial.println("Job done");
}
