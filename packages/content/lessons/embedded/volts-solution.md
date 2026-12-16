```cpp
#define LIGHT A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  float volts = analogRead(LIGHT) * 5.0 / 1023;
  Serial.println(volts);
  delay(500);
}
```
