int p = 100;

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  if (millis() >= 4000) p = 200;
  analogWrite(5, p);
  analogWrite(6, p);
  Serial.println(p * 90.0 / 255);
  delay(1000);
}
