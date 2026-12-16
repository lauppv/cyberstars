bool down = false;

void setup() {
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  bool pressed = digitalRead(12) == LOW;
  if (pressed && !down) {
    unsigned long seconds = millis() / 1000UL;
    Serial.println("Awake: " + String(seconds) + " s");
  }
  down = pressed;
  delay(15);
}
