void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 120);
  analogWrite(6, 120);
}

void loop() {
  if (digitalRead(12) == LOW) {
    analogWrite(5, 0);
    analogWrite(6, 0);
  }
  delay(3000);
  Serial.println("Job done");
}
