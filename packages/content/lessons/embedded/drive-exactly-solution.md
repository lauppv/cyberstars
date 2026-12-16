```cpp
#define LEFT_WHEEL 2
#define RIGHT_WHEEL 3
#define CM_PER_PULSE 4.08

volatile int pulses = 0;

void count() {
  pulses++;
}

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void driveCentimetres(int cm) {
  int target = cm / CM_PER_PULSE;
  pulses = 0;
  drive(180, 180);
  while (pulses < target - 8) {
  }
  drive(70, 70);
  while (pulses < target) {
  }
  drive(0, 0);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  pinMode(RIGHT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);

  driveCentimetres(198);
}

void loop() {
}
```
