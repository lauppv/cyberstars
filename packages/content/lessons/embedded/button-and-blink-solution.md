```cpp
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
bool on = false;

int state = HIGH;
unsigned long changedAt = 0;
int presses = 0;
bool driving = false;

void blink() {
  if (millis() - lastBlink >= 500) {
    lastBlink = millis();
    on = !on;
    digitalWrite(LED, on);
  }
}

void button() {
  int seen = digitalRead(BUTTON);
  if (seen != state && millis() - changedAt >= 20) {
    state = seen;
    changedAt = millis();
    if (state == LOW) {
      presses++;
      Serial.print("Presses: ");
      Serial.println(presses);
      driving = !driving;
      if (driving) {
        drive(150, 150);
      } else {
        drive(0, 0);
      }
    }
  }
}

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
  blink();
  button();
}
```
