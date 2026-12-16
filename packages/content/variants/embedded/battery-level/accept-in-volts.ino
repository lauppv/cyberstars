void setup() {
  Serial.begin(9600);
}

void loop() {
  float volts = analogRead(A2) * 5.0 / 1023 * 2;
  int percent = (volts - 6.6) / (8.4 - 6.6) * 100;
  if (percent > 100) percent = 100;
  if (percent < 0) percent = 0;
  Serial.println("Battery: " + String(percent) + "%");
  delay(1000);
}
