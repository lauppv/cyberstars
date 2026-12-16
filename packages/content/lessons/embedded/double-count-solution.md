```cpp
#define BUTTON 12

int before = HIGH;
int presses = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (now != before) {
    if (now == LOW) {
      presses++;
      Serial.print("Presses: ");
      Serial.println(presses);
    }
    delay(20);
    before = now;
  }
}
```
