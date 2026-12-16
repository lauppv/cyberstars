```cpp
#define BUTTON 12

int before = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (before == HIGH && now == LOW) {
    Serial.println("Hello!");
  }
  before = now;
}
```
