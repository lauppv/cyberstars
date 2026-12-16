```cpp
#define BUTTON 12

int before = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (now != before) {
    delay(20);
    now = digitalRead(BUTTON);
    if (now == LOW && before == HIGH) {
      Serial.print("Awake: ");
      Serial.print(millis() / 1000);
      Serial.println(" s");
    }
    before = now;
  }
}
```
