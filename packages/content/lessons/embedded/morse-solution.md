```cpp
#define LED 13

void flash(int howLong) {
  digitalWrite(LED, HIGH);
  delay(howLong);
  digitalWrite(LED, LOW);
  delay(200);
}

void setup() {
  pinMode(LED, OUTPUT);

  flash(600);
  flash(600);
  flash(600);
  delay(400);

  flash(600);
  flash(200);
  flash(600);
}

void loop() {
}
```
