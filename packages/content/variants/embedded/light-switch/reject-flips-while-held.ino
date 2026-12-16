#define BUTTON 12
#define LED 13

bool lightOn = false;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    lightOn = !lightOn;
    digitalWrite(LED, lightOn);
    delay(250);
  }
}
