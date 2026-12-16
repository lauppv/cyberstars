#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  long held = 0;
  while (digitalRead(BUTTON) == LOW) {
    delayMicroseconds(100);
    held++;
  }
  if (held >= 5000) Serial.println("Send all");
  else if (held > 0) Serial.println("Photo");
}
