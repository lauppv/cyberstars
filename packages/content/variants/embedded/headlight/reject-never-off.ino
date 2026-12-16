void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  if (analogRead(A0) < 300) digitalWrite(13, HIGH);
  delay(50);
}
