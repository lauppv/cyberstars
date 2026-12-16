void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.print("Battery: ");
  Serial.print(map(analogRead(A2), 675, 859, 0, 100));
  Serial.println("%");
  delay(1000);
}
