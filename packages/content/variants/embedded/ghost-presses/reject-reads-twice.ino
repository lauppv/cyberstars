#define BUTTON 12
#define LED 13

void setup() {
  pinMode(BUTTON, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    delay(20);
    if (digitalRead(BUTTON) == LOW) digitalWrite(LED, HIGH);
  } else {
    digitalWrite(LED, LOW);
  }
}
