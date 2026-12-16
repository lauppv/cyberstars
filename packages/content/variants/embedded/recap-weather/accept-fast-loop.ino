bool on = false;

void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  float battery = analogRead(A2) * 10.0 / 1023;
  if (battery < 6.6 + 0.2 * 1.8) {
    on = false;
    Serial.println("Battery low");
  } else {
    float light = analogRead(A0) / 10.23;
    if (light < 30) on = true;
    if (light > 40) on = false;
    Serial.print("Light: ");
    Serial.print((int)light);
    Serial.print("%, temperature: ");
    Serial.println(analogRead(A1) * 500.0 / 1023 - 50);
  }
  digitalWrite(13, on);
  delay(1000);
}
