```cpp
#define BATTERY A2

void setup() {
  Serial.begin(9600);
}

void loop() {
  int percent = map(analogRead(BATTERY), 675, 859, 0, 100);
  percent = constrain(percent, 0, 100);
  Serial.print("Battery: ");
  Serial.print(percent);
  Serial.println("%");
  delay(1000);
}
```
