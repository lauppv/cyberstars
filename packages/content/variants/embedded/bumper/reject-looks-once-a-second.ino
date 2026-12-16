#define BUMPER 8

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  int power = digitalRead(BUMPER) == LOW ? 0 : 70;
  analogWrite(5, power);
  analogWrite(6, power);
  delay(1000);
}
