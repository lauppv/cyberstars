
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
  pinMode(13, OUTPUT);
}

void loop() {
  int reading = analogRead(A0);
  if (reading < 300) {
    digitalWrite(13, HIGH);
    drive(0, 0);
  } else if (reading > 400) {
    digitalWrite(13, LOW);
  }
  if (reading > 300) {
    drive(200, 200);
  }
  delay(100);
}
