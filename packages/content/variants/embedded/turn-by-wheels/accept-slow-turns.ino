volatile int l = 0;

void tick() {
  l++;
}

void run(int a, int b, int n) {
  l = 0;
  digitalWrite(4, a > 0);
  digitalWrite(7, b > 0);
  analogWrite(5, abs(a));
  analogWrite(6, abs(b));
  while (l < n) delay(1);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(700);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(3), tick, RISING);
  for (int i = 0; i < 2; i++) {
    run(150, 150, 22);
    run(70, -70, 16);
  }
}

void loop() {
}
