#define TRIG 9
#define ECHO 10
unsigned long a = 0;

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(13, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  if (pulseIn(ECHO, HIGH) / 58 < 30) {
    analogWrite(5, 0);
    analogWrite(6, 0);
    digitalWrite(13, LOW);
    while (true) {
    }
  }
  analogWrite(5, 150);
  analogWrite(6, 150);
  if (millis() - a >= 250) {
    a = millis();
    digitalWrite(13, !digitalRead(13));
  }
  delay(10);
}
