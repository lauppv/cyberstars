```cpp
#define LED 13

void flash(int howLong) {
  digitalWrite(LED, HIGH);
  forward();
  delay(howLong);
  digitalWrite(LED, LOW);
  stop();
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

// Dusty's wheels, from the first lesson

void forward() {
  wheels(HIGH, HIGH);
}

void backward() {
  wheels(LOW, HIGH);
}

void stop() {
  wheels(LOW, LOW);
}

void wheels(int direction, int power) {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, direction);
  digitalWrite(7, direction);
  digitalWrite(5, power);
  digitalWrite(6, power);
}
```
