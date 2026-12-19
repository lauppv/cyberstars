const int button = 12;
const int led = 13;

void setup() {
  pinMode(led, OUTPUT);
  pinMode(button, INPUT_PULLUP);
}

void loop() {
  bool pressed = !digitalRead(button);
  digitalWrite(led, pressed);
  if (pressed) forward();
  else stop();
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
