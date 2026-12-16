```cpp
#define LEFT_WHEEL 2
#define CM_PER_PULSE 4.08

volatile int pulses = 0;
int pulsesThen = 0;
unsigned long last = 0;

void count() {
  pulses++;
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
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
  Serial.begin(9600);

  drive(100, 100);
}

void loop() {
  if (millis() >= 4000) {
    drive(200, 200);
  }

  if (millis() - last >= 1000) {
    last = last + 1000;
    int now = pulses;
    Serial.println((now - pulsesThen) * CM_PER_PULSE);
    pulsesThen = now;
  }
}
```
