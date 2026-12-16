void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  int reading = analogRead(A0);
  if (reading < 300) digitalWrite(13, HIGH);
  else if (reading > 400) digitalWrite(13, LOW);
  else digitalWrite(13, LOW);
  delay(100);
}
