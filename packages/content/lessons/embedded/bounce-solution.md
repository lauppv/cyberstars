```cpp
#define BUTTON 12

int before = HIGH;
int presses = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTTON) != before) {
    delay(20);
    int now = digitalRead(BUTTON);
    if (before == HIGH && now == LOW) {
      presses++;
      Serial.print("Presses: ");
      Serial.println(presses);
    }
    before = now;
  }
}
```
