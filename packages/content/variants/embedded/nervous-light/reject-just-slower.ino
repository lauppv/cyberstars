#define LIGHT A0
#define LED 13
#define ON_BELOW 400
#define OFF_ABOVE 300

bool on = false;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  int reading = analogRead(LIGHT);
  if (on && reading > OFF_ABOVE) {
    on = false;
  } else if (!on && reading < ON_BELOW) {
    on = true;
  }
  digitalWrite(LED, on);
  delay(1000);
}
