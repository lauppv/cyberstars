```cpp
#define LED 13

// Half of the battery: 360. The chip needs 15 * 20 = 300 of it.
// 60 are left for the lamp: 60 / 15 = 4 seconds of light, in 20 flashes.
#define FLASH 195

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(FLASH);
  digitalWrite(LED, LOW);
  delay(1000 - FLASH);
}
```
