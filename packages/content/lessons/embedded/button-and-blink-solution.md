```cpp
#define BUTTON 12
#define LED 13

unsigned long lastBlink = 0;
bool on = false;

int state = HIGH;
unsigned long changedAt = 0;
int presses = 0;

void blink() {
  if (millis() - lastBlink >= 500) {
    lastBlink = millis();
    on = !on;
    digitalWrite(LED, on);
  }
}

void button() {
  int seen = digitalRead(BUTTON);
  if (seen != state && millis() - changedAt >= 20) {
    state = seen;
    changedAt = millis();
    if (state == LOW) {
      presses++;
      Serial.print("Presses: ");
      Serial.println(presses);
    }
  }
}

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  blink();
  button();
}
```
