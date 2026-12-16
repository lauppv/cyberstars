void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  bool pressed = false;
  while (millis() < 5000) if (digitalRead(12) == LOW) pressed = true;
  Serial.println(pressed ? "Started by hand" : "Started alone");
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  digitalWrite(5, HIGH);
  digitalWrite(6, HIGH);
  delay(2000);
  digitalWrite(5, LOW);
  digitalWrite(6, LOW);
}

void loop() {
}
