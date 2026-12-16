```cpp
#define LIGHT A0
#define HEAT A1
#define BUTTON 12

unsigned long last = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (millis() - last >= 1000) {
    last = last + 1000;
    Serial.print(last / 1000);
    Serial.print(",");
    Serial.print(analogRead(LIGHT));
    Serial.print(",");
    Serial.print(analogRead(HEAT));
    Serial.print(",");
    Serial.println(digitalRead(BUTTON) == LOW ? 1 : 0);
  }
}
```
