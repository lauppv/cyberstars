```cpp
#define BUTTON 12
#define LED 13

int before = HIGH;
bool lightOn = false;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (before == HIGH && now == LOW) {
    lightOn = !lightOn;
    digitalWrite(LED, lightOn);
  }
  before = now;
}
```
