char b[24];
byte n = 0;
long cm = 0;

void run(int l, int r, unsigned long ms) {
  digitalWrite(4, l > 0);
  digitalWrite(7, r > 0);
  analogWrite(5, abs(l));
  analogWrite(6, abs(r));
  delay(ms);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int c = Serial.read();
  if (c < 0) return;
  if (c != '\n') {
    if (n < 23) b[n++] = c;
    return;
  }
  b[n] = 0;
  n = 0;
  int k = strncmp(b, "DRIVE ", 6) ? 0 : atoi(b + 6);
  if (!strcmp(b, "REPORT")) {
    Serial.println("Driven: " + String(cm));
  } else if (!strcmp(b, "RIGHT")) {
    run(100, -100, 1957);
    Serial.println("OK");
  } else if (!strcmp(b, "LEFT")) {
    run(-100, 100, 1957);
    Serial.println("OK");
  } else if (k >= 1 && k <= 200) {
    run(150, 150, k * 18.89);
    cm += k;
    Serial.println("OK");
  } else {
    Serial.println("ERROR");
  }
}
