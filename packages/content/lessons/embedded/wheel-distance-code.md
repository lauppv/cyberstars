#define LEFT_WHEEL 2
#define RIGHT_WHEEL 3

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  pinMode(RIGHT_WHEEL, INPUT);
  Serial.begin(9600);

  drive(180, 90);
}

void loop() {
  if (millis() >= 3000) {
    drive(0, 0);
  }

}
