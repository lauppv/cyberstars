unsigned long next = 0;
long n = 0;

void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  n++;
  if (millis() >= next) {
    next += 500;
    digitalWrite(13, !digitalRead(13));
    if (digitalRead(13)) {
      Serial.println(n);
      n = 0;
    }
  }
}
