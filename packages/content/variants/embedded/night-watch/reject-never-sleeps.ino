int n = 0;
void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  static bool down = false;
  delay(15);
  float t = analogRead(A1) * 500.0 / 1023 - 50;
  if (t < -30) digitalWrite(13, HIGH);
  else if (t > -25) digitalWrite(13, LOW);
  bool now = !digitalRead(12);
  if (now && !down) Serial.println("Visit " + String(++n) + ": " + String(t, 0));
  down = now;
}
