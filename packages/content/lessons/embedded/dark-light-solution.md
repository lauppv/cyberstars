```cpp
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Slow blink started");
}

void loop() {
  digitalWrite(LED, HIGH);
  Serial.println("Light on");
  delay(1000);
  digitalWrite(LED, LOW);
  Serial.println("Light off");
  delay(1000);
}
```
