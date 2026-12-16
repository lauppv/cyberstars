bool going = true;
unsigned long a = 0, b = 0, c = 0, d = 0;
int old = HIGH;

void drive(int l, int r) {
  digitalWrite(4, l > 0);
  digitalWrite(7, r > 0);
  analogWrite(5, abs(l));
  analogWrite(6, abs(r));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, INPUT);
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - c >= 2000) {
    c += 2000;
    Serial.println("Time: " + String(c / 1000) + " s");
  }
  int seen = digitalRead(12);
  if (seen != old && now - d > 20) {
    old = seen;
    d = now;
    if (seen == LOW) going = !going;
    if (!going) {
      drive(0, 0);
      digitalWrite(13, LOW);
    }
  }
  if (!going) return;
  if (now - a >= 250) {
    a = now;
    digitalWrite(13, !digitalRead(13));
  }
  if (now - b >= 50) {
    b = now;
    digitalWrite(9, HIGH);
    delayMicroseconds(10);
    digitalWrite(9, LOW);
    if (pulseIn(10, HIGH) / 58 < 75) drive(-120, 120);
    else drive(160, 160);
  }
}
