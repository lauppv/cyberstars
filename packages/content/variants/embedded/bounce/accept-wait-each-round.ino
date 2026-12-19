#define BUTTON 12

bool driving = false;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  static bool wasPressed = false;
  bool pressed = digitalRead(BUTTON) == LOW;
  if (pressed && !wasPressed) {
    driving = !driving;
    if (driving) {
      forward();
    } else {
      stop();
    }
  }
  wasPressed = pressed;
  delay(15);
}

// Dusty's wheels: see "Dusty's wheels" in the lesson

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
