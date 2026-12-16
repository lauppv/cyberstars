bool going = true;
unsigned long a = 0, c = 0;

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 180);
  analogWrite(6, 180);
}

void loop() {
  unsigned long now = millis();
  if (now - c >= 2000) {
    c = now;
    Serial.println("Time: " + String(c / 1000) + " s");
  }
  if (now - a >= 250) {
    a = now;
    digitalWrite(13, !digitalRead(13));
  }
}
