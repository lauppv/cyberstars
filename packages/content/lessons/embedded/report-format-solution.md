```cpp
#define LIGHT A0
#define HEAT A1
#define DARK 300
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

unsigned long last = 0;
bool driving = false;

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
  if (analogRead(LIGHT) < DARK) {
    drive(0, 0);
    driving = false;
  } else {
    drive(200, 200);
    driving = true;
  }

  if (millis() - last >= 1000) {
    last = last + 1000;
    Serial.print(last / 1000);
    Serial.print(",");
    Serial.print(analogRead(LIGHT));
    Serial.print(",");
    Serial.print(analogRead(HEAT));
    Serial.print(",");
    Serial.println(driving ? 1 : 0);
  }
}
```
