```cpp
#define LIGHT A0
#define HEAT A1
#define BATTERY A2
#define LED 13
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

float temperature() {
  float volts = analogRead(HEAT) * 5.0 / 1023;
  return (volts - 0.5) / 0.01;
}

int lightPercent() {
  return map(analogRead(LIGHT), 0, 1023, 0, 100);
}

int batteryPercent() {
  return constrain(map(analogRead(BATTERY), 675, 859, 0, 100), 0, 100);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (batteryPercent() < 20) {
    Serial.println("Battery low");
    digitalWrite(LED, LOW);
    drive(0, 0);
  } else {
    int light = lightPercent();
    Serial.print("Light: ");
    Serial.print(light);
    Serial.print("%, temperature: ");
    Serial.println(temperature());

    if (light < 30) {
      drive(0, 0);
      digitalWrite(LED, HIGH);
    } else if (light > 40) {
      digitalWrite(LED, LOW);
      drive(200, 200);
    }
  }
  delay(1000);
}
```
