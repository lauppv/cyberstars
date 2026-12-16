```cpp
#define TRIG 9
#define ECHO 10
#define BUTTON 12
#define LED 13

enum State { PATROL, RESTING };
State state = PATROL;

unsigned long lastBlink = 0;
unsigned long lastLook = 0;
unsigned long lastReport = 0;
unsigned long changedAt = 0;
int button = HIGH;

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void blink() {
  if (millis() - lastBlink >= 250) {
    lastBlink = millis();
    digitalWrite(LED, !digitalRead(LED));
  }
}

void look() {
  if (millis() - lastLook >= 50) {
    lastLook = millis();
    if (distance() < 70) {
      drive(130, -130);
    } else {
      drive(180, 180);
    }
  }
}

void report() {
  if (millis() - lastReport >= 2000) {
    lastReport = lastReport + 2000;
    Serial.print("Time: ");
    Serial.print(lastReport / 1000);
    Serial.println(" s");
  }
}

bool pressed() {
  int seen = digitalRead(BUTTON);
  if (seen != button && millis() - changedAt >= 20) {
    button = seen;
    changedAt = millis();
    return button == LOW;
  }
  return false;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  report();

  switch (state) {
    case PATROL:
      blink();
      look();
      if (pressed()) {
        drive(0, 0);
        digitalWrite(LED, LOW);
        state = RESTING;
      }
      break;

    case RESTING:
      if (pressed()) {
        state = PATROL;
      }
      break;
  }
}
```
