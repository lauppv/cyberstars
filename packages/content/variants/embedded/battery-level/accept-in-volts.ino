#define BATTERY A2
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

bool parked = false;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  float volts = analogRead(BATTERY) * 5.0 / 1023 * 2;
  int percent = (volts - 6.6) / (8.4 - 6.6) * 100;
  if (percent > 100) percent = 100;
  if (percent < 0) percent = 0;
  Serial.println("Battery: " + String(percent) + "%");
  if (percent <= 20) {
    parked = true;
  }
  drive(parked ? 0 : 200, parked ? 0 : 200);
  delay(1000);
}
