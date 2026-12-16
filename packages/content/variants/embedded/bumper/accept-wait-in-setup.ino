#define BUMPER 8

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 80);
  analogWrite(6, 80);
  while (digitalRead(BUMPER) == HIGH) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
