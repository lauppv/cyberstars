volatile long left = 0;
unsigned long next = 500;

void tick() {
  left++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), tick, RISING);
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 180);
  analogWrite(6, 90);
}

void loop() {
  if (millis() >= 3000) {
    analogWrite(5, 0);
    analogWrite(6, 0);
  }
  if (millis() >= next) {
    next += 500;
    Serial.println(left * 4.08);
  }
}
