#define LED 13

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
  Serial.println("Dusty has landed");
  Serial.println("Battery: 94%");
  for (int n = 1; ; n++) {
    Serial.print("Signal ");
    Serial.println(n);
    for (int i = 0; i < 3; i++) {
      digitalWrite(LED, HIGH);
      delay(100);
      digitalWrite(LED, LOW);
      delay(100);
    }
    delay(1400);
  }
}

void loop() {
}
