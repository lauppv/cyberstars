#define LED 13

void setup() {
  Serial.begin(9600);
  Serial.println("Slow blink started");
}

void loop() {
  pinMode(LED, OUTPUT);
  digitalWrite(LED, HIGH);
  Serial.println("Light on");
  delay(1000);
  digitalWrite(LED, LOW);
  Serial.println("Light off");
  delay(1000);
}
