const float step = 5.0 / 1024;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(analogRead(A0) * step);
  delay(500);
}
