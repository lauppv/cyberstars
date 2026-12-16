```cpp
#define BUTTON 12

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

ISR(PCINT0_vect) {
  if (digitalRead(BUTTON) == LOW) {
    drive(0, 0);
  }
}

void longJob() {
  delay(3000);
  Serial.println("Job done");
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);

  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);

  drive(120, 120);
}

void loop() {
  longJob();
}
```
