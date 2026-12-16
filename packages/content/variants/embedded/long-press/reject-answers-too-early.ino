#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    delay(500);
    if (digitalRead(BUTTON) == LOW) {
      Serial.println("Send all");
      while (digitalRead(BUTTON) == LOW) delay(10);
      delay(20);
    } else {
      Serial.println("Photo");
    }
  }
}
