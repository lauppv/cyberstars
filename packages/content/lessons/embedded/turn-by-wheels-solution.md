```cpp
#define LEFT_WHEEL 2
#define RIGHT_WHEEL 3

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

void move(int left, int right, int howMany) {
  pulses = 0;
  drive(left, right);
  while (pulses < howMany) {
  }
  drive(0, 0);
  delay(500);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  pinMode(RIGHT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);

  move(120, 120, 23);     // one metre, and it rolls on a little
  move(100, -100, 16);    // a quarter turn
  move(120, 120, 23);
  move(100, -100, 16);
}

void loop() {
}
```
