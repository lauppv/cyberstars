#define BUTTON 12
#define LED 13

int presses = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    presses++;
    digitalWrite(LED, presses % 2 == 1 ? HIGH : LOW);
    while (digitalRead(BUTTON) == LOW) {
      delay(1);
    }
  }
}
