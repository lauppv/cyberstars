#define TRIG 9
#define ECHO 10

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 26000);
  if (us == 0) {
    Serial.println("Clear");
  } else {
    Serial.println("Rock: " + String(us / 58) + " cm");
  }
  delay(500);
}
