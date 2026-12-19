#define BUTTON 12
#define LED 13

int presses = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  forward();
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    presses++;
    digitalWrite(LED, presses % 2 == 1 ? HIGH : LOW);
    while (digitalRead(BUTTON) == LOW) {
      delay(1);
    }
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
