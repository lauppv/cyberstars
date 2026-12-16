bool going = true;
unsigned long a = 0, b = 0, c = 0;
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
  if (digitalRead(12) == LOW) {
    drive(0, 0);
    digitalWrite(13, LOW);
    delay(500);
    while (digitalRead(12) == HIGH) {
    }
    delay(500);
  }
  unsigned long now = millis();
  if (now - c >= 2000) {
    c = now;
    Serial.println("Time: " + String(c / 1000) + " s");
  }
  if (now - a >= 250) {
    a = now;
    digitalWrite(13, !digitalRead(13));
  }
  if (now - b >= 50) {
    b = now;
    digitalWrite(9, HIGH);
    delayMicroseconds(10);
    digitalWrite(9, LOW);
    if (pulseIn(10, HIGH) / 58 < 70) drive(130, -130);
    else drive(180, 180);
  }
}
