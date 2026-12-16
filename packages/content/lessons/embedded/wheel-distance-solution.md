```cpp
#define LEFT_WHEEL 2
#define RIGHT_WHEEL 3
#define CM_PER_PULSE 4.08

volatile int leftPulses = 0;
volatile int rightPulses = 0;
unsigned long lastReport = 0;

void countLeft() {
  leftPulses++;
}

void countRight() {
  rightPulses++;
}

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  pinMode(RIGHT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), countLeft, RISING);
  attachInterrupt(digitalPinToInterrupt(RIGHT_WHEEL), countRight, RISING);
  Serial.begin(9600);

  drive(180, 90);
}

void loop() {
  if (millis() >= 3000) {
    drive(0, 0);
  }

  if (millis() - lastReport >= 500) {
    lastReport = millis();
    float pulses = (leftPulses + rightPulses) / 2.0;
    Serial.println(pulses * CM_PER_PULSE);
  }
}
```
