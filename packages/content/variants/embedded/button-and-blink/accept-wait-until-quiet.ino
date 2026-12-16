unsigned long last = 0, moved = 0;
int raw = HIGH, stable = HIGH, n = 0;

void setup() {
  pinMode(13, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - last >= 500) {
    last += 500;
    digitalWrite(13, !digitalRead(13));
  }
  int r = digitalRead(12);
  if (r != raw) {
    raw = r;
    moved = now;
  }
  if (now - moved > 10 && raw != stable) {
    stable = raw;
    if (stable == LOW) Serial.println("Presses: " + String(++n));
  }
}
