```cpp
#define LIGHT A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(analogRead(LIGHT));
  delay(500);
}
```
