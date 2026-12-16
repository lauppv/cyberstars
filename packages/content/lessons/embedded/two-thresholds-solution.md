```cpp
#define LIGHT A0
#define LED 13
#define DARK 300
#define BRIGHT 400

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  int reading = analogRead(LIGHT);
  if (reading < DARK) {
    digitalWrite(LED, HIGH);
  } else if (reading > BRIGHT) {
    digitalWrite(LED, LOW);
  }
  delay(100);
}
```
