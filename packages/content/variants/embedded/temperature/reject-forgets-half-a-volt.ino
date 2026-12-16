void setup() {
  Serial.begin(9600);
}

void loop() {
  float volts = analogRead(A1) * 5.0 / 1023;
  Serial.println(volts * 100);
  delay(1000);
}
