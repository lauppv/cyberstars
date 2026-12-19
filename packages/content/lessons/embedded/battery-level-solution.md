```cpp
#define BATTERY A2
#define LOW_BATTERY 20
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
  int percent = map(analogRead(BATTERY), 675, 859, 0, 100);
  percent = constrain(percent, 0, 100);
  Serial.print("Battery: ");
  Serial.print(percent);
  Serial.println("%");

  if (percent <= LOW_BATTERY) {
    drive(0, 0);
  } else {
    drive(200, 200);
  }
  delay(1000);
}
```
