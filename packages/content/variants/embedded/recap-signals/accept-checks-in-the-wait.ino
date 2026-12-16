volatile int n = 0;
volatile bool halt = false;

void tick() {
  n++;
}

void leg(int l, int r, int howMany) {
  if (halt) return;
  n = 0;
  digitalWrite(4, l > 0);
  digitalWrite(7, r > 0);
  analogWrite(5, abs(l));
  analogWrite(6, abs(r));
  while (n < howMany) {
    if (digitalRead(12) == LOW) {
      halt = true;
      break;
    }
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  for (int i = 0; i < 400 && !halt; i++) {
    if (digitalRead(12) == LOW) halt = true;
    delay(1);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(3), tick, RISING);
  for (int i = 0; i < 4; i++) {
    leg(150, 150, 22);
    leg(90, -90, 16);
  }
}

void loop() {
}
