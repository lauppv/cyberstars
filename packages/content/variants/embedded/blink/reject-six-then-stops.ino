#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  for (int i = 0; i < 6; i++) {
    digitalWrite(LED, HIGH);
    delay(250);
    digitalWrite(LED, LOW);
    delay(250);
  }
}

void loop() {
}
