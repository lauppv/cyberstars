#define LEFT_WHEEL 2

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
  Serial.begin(9600);

  drive(100, 100);
}

void loop() {
  if (millis() >= 4000) {
    drive(200, 200);
  }

}
