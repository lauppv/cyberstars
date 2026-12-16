void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, analogRead(A0) < 300);
  delay(100);
}
