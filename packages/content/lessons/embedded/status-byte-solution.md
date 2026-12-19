```cpp
#define BUMPER 8
#define BUTTON 12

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

uint8_t sent = 0;

void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
  driveSlowly();
}

void loop() {
  uint8_t status = 1 << 2;
  if (digitalRead(BUTTON) == LOW) {
    status = status | (1 << 0);
  }
  if (digitalRead(BUMPER) == LOW) {
    status = status | (1 << 1);
  }

  if (status & (1 << 1)) {
    stopWheels();
  }

  if (status != sent) {
    Serial.println(status);
    sent = status;
  }
  delay(20);
}
```
