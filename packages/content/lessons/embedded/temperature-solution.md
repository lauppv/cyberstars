```cpp
#define HEAT A1

void setup() {
  Serial.begin(9600);
}

void loop() {
  float volts = analogRead(HEAT) * 5.0 / 1023;
  float degrees = (volts - 0.5) / 0.01;
  Serial.println(degrees);
  delay(1000);
}
```
