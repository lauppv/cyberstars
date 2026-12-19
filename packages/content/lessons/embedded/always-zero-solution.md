```cpp
#define HEAT A1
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
  Serial.begin(9600);
}

void loop() {
  int reading = analogRead(HEAT);
  float volts = reading / 1023.0 * 5.0;
  float degrees = (volts - 0.5) * 100;

  Serial.print(reading);
  Serial.print(" -> ");
  Serial.println(degrees);

  if (degrees > -30) {
    drive(200, 200);
  } else {
    drive(0, 0);
  }
  delay(1000);
}
```
