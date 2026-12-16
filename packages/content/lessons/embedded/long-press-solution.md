```cpp
#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int held = 0;
  while (digitalRead(BUTTON) == LOW) {
    delay(10);
    held = held + 10;
  }

  if (held >= 500) {
    Serial.println("Send all");
  } else if (held > 30) {
    Serial.println("Photo");
  }
}
```
