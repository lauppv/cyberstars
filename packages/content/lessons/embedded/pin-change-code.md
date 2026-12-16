#define BUTTON 12

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void longJob() {
  delay(3000);
  Serial.println("Job done");
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);

  drive(120, 120);
}

void loop() {
  longJob();
}
