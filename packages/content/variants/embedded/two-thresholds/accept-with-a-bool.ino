bool on = false;

void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  int reading = analogRead(A0);
  if (!on && reading < 300) on = true;
  if (on && reading > 400) on = false;
  digitalWrite(13, on);
  delay(50);
}
