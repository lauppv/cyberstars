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

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (map(analogRead(A2), 675, 859, 0, 100) < 20) {
    Serial.println("Battery low");
    digitalWrite(LED, LOW);
    drive(0, 0);
  } else {
    int light = map(analogRead(A0), 0, 1023, 0, 100);
    digitalWrite(LED, light < 30);
    drive(light < 30 ? 0 : 200, light < 30 ? 0 : 200);
    Serial.print("Light: ");
    Serial.print(light);
    Serial.print("%, temperature: ");
    Serial.println((analogRead(A1) * 5.0 / 1023 - 0.5) * 100);
  }
  delay(1000);
}
