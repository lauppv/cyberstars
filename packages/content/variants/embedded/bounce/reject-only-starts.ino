#define BUTTON 12

int before = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(BUTTON) != before) {
    delay(20);
    int now = digitalRead(BUTTON);
    if (before == HIGH && now == LOW) {
      forward();
    }
    before = now;
  }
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
