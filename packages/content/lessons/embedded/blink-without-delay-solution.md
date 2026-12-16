```cpp
#define LED 13

unsigned long last = 0;
unsigned long rounds = 0;
bool on = false;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  rounds++;
  unsigned long now = millis();
  if (now - last >= 500) {
    last = now;
    on = !on;
    digitalWrite(LED, on);
    if (on) {
      Serial.println(rounds);
      rounds = 0;
    }
  }
}
```
