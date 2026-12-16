```cpp
#define LIGHT A0
#define LED 13
#define DARK 300

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (analogRead(LIGHT) < DARK) {
    digitalWrite(LED, HIGH);
  } else {
    digitalWrite(LED, LOW);
  }
  delay(100);
}
```
