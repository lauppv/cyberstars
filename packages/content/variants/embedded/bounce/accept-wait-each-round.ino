#define BUTTON 12

int count = 0;

void setup() {
  Serial.begin(9600);
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  static bool wasPressed = false;
  bool pressed = digitalRead(BUTTON) == LOW;
  if (pressed && !wasPressed) {
    count++;
    Serial.print("Presses: ");
    Serial.println(count);
  }
  wasPressed = pressed;
  delay(15);
}
