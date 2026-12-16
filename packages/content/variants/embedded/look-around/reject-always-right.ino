#define TRIG 9
#define ECHO 10

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 100);
  delay(1957);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(400);
  digitalWrite(7, HIGH);
  analogWrite(5, 200);
  analogWrite(6, 200);
  delay(1417);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
