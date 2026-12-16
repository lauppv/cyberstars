```cpp
#define LEFT_WHEEL 2
#define RIGHT_WHEEL 3
#define BUTTON 12

volatile int pulses = 0;
volatile bool stopped = false;

void count() {
  pulses++;
}

void drive(int left, int right) {
  if (stopped) {
    left = 0;
    right = 0;
  }
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

ISR(PCINT0_vect) {
  if (digitalRead(BUTTON) == LOW) {
    stopped = true;
    drive(0, 0);
  }
}

void move(int left, int right, int howMany) {
  pulses = 0;
  drive(left, right);
  while (pulses < howMany && !stopped) {
  }
  drive(0, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  pinMode(RIGHT_WHEEL, INPUT);
  pinMode(BUTTON, INPUT_PULLUP);

  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);

  for (int side = 0; side < 4; side++) {
    move(150, 150, 22);
    move(100, -100, 16);
  }
}

void loop() {
}
```
