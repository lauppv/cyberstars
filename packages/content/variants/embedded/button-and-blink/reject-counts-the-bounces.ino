unsigned long last = 0;
int before = HIGH, n = 0;

void setup() {
  pinMode(13, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (millis() - last >= 500) {
    last = millis();
    digitalWrite(13, !digitalRead(13));
  }
  int now = digitalRead(12);
  if (now == LOW && before == HIGH) {
    n++;
    Serial.print("Presses: ");
    Serial.println(n);
  }
  before = now;
}
