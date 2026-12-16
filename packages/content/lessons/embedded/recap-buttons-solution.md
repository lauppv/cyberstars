```cpp
#define BUMPER 8
#define BUTTON 12
#define LED 13

void driveSlowly() {
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
}

void stopWheels() {
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);

  while (digitalRead(BUTTON) == HIGH) {
  }
  Serial.println("Driving");
  digitalWrite(LED, HIGH);
  driveSlowly();

  while (digitalRead(BUMPER) == HIGH) {
  }
  stopWheels();
  digitalWrite(LED, LOW);
  Serial.println("Touched a rock");
}

void loop() {
}
```
