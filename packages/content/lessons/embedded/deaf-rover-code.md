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

unsigned long lastBlink = 0;
unsigned long changedAt = 0;
int state = HIGH;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
  drive(150, 150);
}

void loop() {
  unsigned long now = millis();

  if (now - lastBlink >= 1000) {
    digitalWrite(LED, HIGH);
    delay(1000);
    digitalWrite(LED, LOW);
    lastBlink = millis();
  }

  int seen = digitalRead(BUTTON);
  if (seen != state && now - changedAt >= 20) {
    state = seen;
    changedAt = now;
    if (state == LOW) {
      Serial.println("I hear you");
      drive(0, 0);
    }
  }
}
