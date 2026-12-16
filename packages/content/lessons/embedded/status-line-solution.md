```cpp
int battery = 87;
int temperature = -12;
int wheels = 6;

void setup() {
  Serial.begin(9600);
  Serial.print("Battery: ");
  Serial.print(battery);
  Serial.print("%, temperature: ");
  Serial.print(temperature);
  Serial.print(" C, wheels: ");
  Serial.println(wheels);
}

void loop() {
}
```
