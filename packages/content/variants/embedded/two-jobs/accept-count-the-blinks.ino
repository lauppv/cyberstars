unsigned long last = 0;
int half = 0;

void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (millis() - last >= 250) {
    last += 250;
    half++;
    digitalWrite(13, half % 2);
    if (half % 8 == 0) Serial.println("All is well");
  }
}
