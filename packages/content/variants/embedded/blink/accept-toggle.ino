const int led = 13;
int state = LOW;

void setup() {
  pinMode(led, OUTPUT);
  backward();
}

void loop() {
  state = !state;
  digitalWrite(led, state);
  delay(1000 / 4);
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
