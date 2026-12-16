void setup() {
  Serial.begin(9600);
}

void loop() {
  long millivolts = analogRead(A1) * 5000L / 1024;
  Serial.println((millivolts - 500) / 10.0, 1);
  delay(1000);
}
