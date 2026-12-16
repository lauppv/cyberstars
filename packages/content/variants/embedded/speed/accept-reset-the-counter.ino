volatile int pulses = 0;
unsigned long last = 0;

void count() {
  pulses++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 100);
}

void loop() {
  if (millis() >= 4000) {
    analogWrite(5, 200);
    analogWrite(6, 200);
  }
  if (millis() - last >= 1000) {
    last = millis();
    int n = pulses;
    pulses = 0;
    Serial.println(n * 81.7 / 20);
  }
}
