#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  long held = 0;
  while (digitalRead(BUTTON) == LOW) {
    delayMicroseconds(100);
    held++;
  }
  if (held >= 5000) {
    backward();
    delay(500);
    stop();
  } else if (held > 0) {
    forward();
    delay(500);
    stop();
  }
}

// Dusty's wheels, from the first lesson

void forward() {
  wheels(HIGH, HIGH);
}

void backward() {
  wheels(LOW, HIGH);
}

void stop() {
  wheels(LOW, LOW);
}

void wheels(int direction, int power) {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, direction);
  digitalWrite(7, direction);
  digitalWrite(5, power);
  digitalWrite(6, power);
}
