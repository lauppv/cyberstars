void setup() {
  Serial.begin(9600);
  Serial.print("Battery:");
  Serial.print(87);
  Serial.print("%,temperature:");
  Serial.print(-12);
  Serial.print("C,wheels:");
  Serial.println(6);
}

void loop() {
}
