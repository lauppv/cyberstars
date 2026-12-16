void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.print("Battery: ");
  Serial.print(constrain(map(analogRead(A2), 0, 859, 0, 100), 0, 100));
  Serial.println("%");
  delay(1000);
}
