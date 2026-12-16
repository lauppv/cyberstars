#define LED 13

unsigned long lastBlink = 0;
bool on = false;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - lastBlink >= 250) {
    lastBlink = now;
    on = !on;
    digitalWrite(LED, on);
  }
  delay(2000);
  Serial.println("All is well");
}
