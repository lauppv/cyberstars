#define LED 13

void letter(const char *code) {
  for (int i = 0; code[i] != 0; i++) {
    if (i > 0) delay(200);
    digitalWrite(LED, HIGH);
    forward();
    delay(code[i] == '-' ? 600 : 200);
    digitalWrite(LED, LOW);
    stop();
  }
}

void setup() {
  pinMode(LED, OUTPUT);
  letter("---");
  delay(600);
  letter("-.-");
}

void loop() {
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
