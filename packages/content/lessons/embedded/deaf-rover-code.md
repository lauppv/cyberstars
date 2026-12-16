#define BUTTON 12
#define LED 13

unsigned long lastBlink = 0;
unsigned long changedAt = 0;
int state = HIGH;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();

  if (now - lastBlink >= 1000) {
    digitalWrite(LED, HIGH);
    delay(1000);
    digitalWrite(LED, LOW);
    lastBlink = millis();
  }

  int seen = digitalRead(BUTTON);
  if (seen != state && now - changedAt >= 20) {
    state = seen;
    changedAt = now;
    if (state == LOW) {
      Serial.println("I hear you");
    }
  }
}
