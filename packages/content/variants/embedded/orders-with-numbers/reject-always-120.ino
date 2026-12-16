volatile int n = 0;

void tick() {
  n++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), tick, RISING);
  Serial.begin(9600);
}

void loop() {
  if (Serial.read() == '\n') {
    n = 0;
    digitalWrite(4, HIGH);
    digitalWrite(7, HIGH);
    analogWrite(5, 90);
    analogWrite(6, 90);
    while (n < 28) {
    }
    analogWrite(5, 0);
    analogWrite(6, 0);
    delay(400);
    Serial.println("Done");
  }
}
