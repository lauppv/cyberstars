```cpp
void setup() {
  Serial.begin(9600);
  long days = 203;
  long seconds = days * 24 * 60 * 60;
  Serial.print("Trip: ");
  Serial.print(seconds);
  Serial.println(" seconds");
}

void loop() {
}
```
