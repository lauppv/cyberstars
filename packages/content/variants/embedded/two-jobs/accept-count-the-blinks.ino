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

unsigned long last = 0;
int half = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  drive(150, 150);
}

void loop() {
  if (millis() - last >= 250) {
    last += 250;
    half++;
    digitalWrite(LED, half % 2);
    if (half % 8 == 0) {
      int power = (half / 8) % 2 == 0 ? 150 : -150;
      drive(power, power);
    }
  }
}
