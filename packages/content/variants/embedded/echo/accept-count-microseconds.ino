#define TRIG 9
#define ECHO 10

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(20);
  digitalWrite(TRIG, LOW);
  while (digitalRead(ECHO) == LOW) {
  }
  unsigned long start = micros();
  while (digitalRead(ECHO) == HIGH) {
  }
  Serial.println(micros() - start);
  delay(500);
}
