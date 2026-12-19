```cpp
#define LED 13
// Half of the battery: 1200. The chip needs 15 * 20 = 300, the drive 800 * 1 = 800.
// 100 are left for the lamp: 100 / 15 = 6.6 seconds of light, in 19 flashes.
#define FLASH 345
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  drive(255, 255);
  delay(1000);
  drive(0, 0);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(FLASH);
  digitalWrite(LED, LOW);
  delay(1000 - FLASH);
}
```
