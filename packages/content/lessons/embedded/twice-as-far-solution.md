```cpp
#define LEFT_WHEEL 2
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

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
  Serial.begin(9600);

  drive(120, 120);
  while (pulses < 48) {
  }
  drive(0, 0);
  delay(1000);
  Serial.println(pulses * CM_PER_PULSE);
}

void loop() {
}
```
