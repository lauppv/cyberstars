#define BUTTON 12

int steps = 0;

void setup() {
  Serial.begin(9600);
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  delay(20);
  if (digitalRead(BUTTON) == LOW) {
    steps++;
  } else {
    if (steps >= 25) Serial.println("Send all");
    else if (steps > 1) Serial.println("Photo");
    steps = 0;
  }
}
