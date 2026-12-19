#define BUTTON 12

int steps = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  delay(20);
  if (digitalRead(BUTTON) == LOW) {
    steps++;
  } else {
    if (steps >= 25) {
      backward();
      delay(500);
      stop();
    } else if (steps > 1) {
      forward();
      delay(500);
      stop();
    }
    steps = 0;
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
