```cpp
#define LED 13
#define LEFT_WHEEL 2
#define TRIG 9
#define ECHO 10
#define SIDE 24       // pulses for one metre
#define CORNER 16     // pulses for a quarter turn

enum State { STRAIGHT, TURN, REST };
State state = STRAIGHT;
State next = TURN;

volatile int pulses = 0;
unsigned long blinked = 0;
unsigned long rested = 0;
bool lamp = false;

void count() {
  pulses++;
}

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
  long time = pulseIn(ECHO, HIGH, 12000);
  if (time == 0) {
    return 400;
  }
  return time / 58;
}

void go(State newState) {
  state = newState;
  pulses = 0;
}

void rest(State after) {
  drive(0, 0);
  rested = millis();
  next = after;
  go(REST);
}

void goStraight() {
  if (distance() < 40) {
    drive(0, 0);
    return;
  }
  drive(100, 100);
  if (pulses >= SIDE) {
    rest(TURN);
  }
}

void turnCorner() {
  drive(100, -100);
  if (pulses >= CORNER) {
    rest(STRAIGHT);
  }
}

void waitABit() {
  if (millis() - rested >= 400) {
    go(next);
  }
}

void blinkLamp() {
  if (millis() - blinked >= 500) {
    blinked = blinked + 500;
    lamp = !lamp;
    digitalWrite(LED, lamp);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LED, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LEFT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
}

void loop() {
  blinkLamp();
  switch (state) {
    case STRAIGHT:
      goStraight();
      break;
    case TURN:
      turnCorner();
      break;
    case REST:
      waitABit();
      break;
  }
}
```
