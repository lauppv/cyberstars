#define TRIG 9
#define ECHO 10
unsigned long a = 0, b = 0;

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(13, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  unsigned long now = millis();
  if (now - a >= 250) {
    a = now;
    digitalWrite(13, !digitalRead(13));
  }
  if (now - b >= 40) {
    b = now;
    digitalWrite(TRIG, HIGH);
    delayMicroseconds(10);
    digitalWrite(TRIG, LOW);
    int p = pulseIn(ECHO, HIGH) / 58 < 30 ? 0 : 150;
    analogWrite(5, p);
    analogWrite(6, p);
  }
}
