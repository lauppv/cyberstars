#define BUTTON 12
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

unsigned long last = 0, moved = 0;
int raw = HIGH, stable = HIGH, n = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - last >= 500) {
    last += 500;
    digitalWrite(LED, !digitalRead(LED));
  }
  int r = digitalRead(BUTTON);
  if (r != raw) {
    raw = r;
    moved = now;
  }
  if (now - moved > 10 && raw != stable) {
    stable = raw;
    if (stable == LOW) {
      Serial.println("Presses: " + String(++n));
      int power = n % 2 == 1 ? 150 : 0;
      drive(power, power);
    }
  }
}
