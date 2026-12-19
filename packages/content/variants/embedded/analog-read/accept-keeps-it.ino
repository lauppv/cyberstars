#define LIGHT A0
int reading;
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
  pinMode(LIGHT, INPUT);
  Serial.begin(9600);
}

void loop() {
  reading = analogRead(LIGHT);
  Serial.println(reading);
  int power = map(reading, 0, 1023, 0, 255);
  drive(power, power);
  delay(500);
}
