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

int n = 0;
void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(8, INPUT_PULLUP);
  drive(70, 70);
  while (digitalRead(8) == HIGH) {
  }
  drive(0, 0);
}
void loop() {
  static bool down = false;
  delay(15);
  float t = analogRead(A1) * 500.0 / 1023 - 50;
  if (t < -30) digitalWrite(13, HIGH);
  else if (t > -25) digitalWrite(13, LOW);
  bool now = !digitalRead(12);
  if (now && !down) Serial.println("Visit " + String(++n) + ": " + String(t, 0));
  down = now;
}
