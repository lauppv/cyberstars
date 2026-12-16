#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (map(analogRead(A2), 675, 859, 0, 100) < 20) {
    Serial.println("Battery low");
    digitalWrite(LED, LOW);
  } else {
    int light = map(analogRead(A0), 0, 1023, 0, 100);
    digitalWrite(LED, light < 30);
    Serial.print("Light: ");
    Serial.print(light);
    Serial.print("%, temperature: ");
    Serial.println((analogRead(A1) * 5.0 / 1023 - 0.5) * 100);
  }
  delay(1000);
}
