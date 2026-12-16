#define LED 13

unsigned long last = 0;
bool on = false;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - last >= 250) {
    last = now;
    on = !on;
    digitalWrite(LED, on);
  }
  if (now - last >= 2000) {
    last = now;
    Serial.println("All is well");
  }
}
