```cpp
#define LED 13

int beat = 0;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  beat++;
  digitalWrite(LED, HIGH);
  Serial.print("Beat ");
  Serial.println(beat);
  delay(200);
  digitalWrite(LED, LOW);
  delay(800);
}
```
