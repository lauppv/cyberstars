int before = HIGH, n = 0;

void setup() {
  pinMode(13, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
  int now = digitalRead(12);
  if (now == LOW && before == HIGH) {
    n++;
    Serial.print("Presses: ");
    Serial.println(n);
  }
  before = now;
}
