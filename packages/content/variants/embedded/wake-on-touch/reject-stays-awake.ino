void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  if (digitalRead(12) == LOW) {
    Serial.println("I am fine");
    digitalWrite(13, HIGH);
    delay(500);
    digitalWrite(13, LOW);
  }
}
