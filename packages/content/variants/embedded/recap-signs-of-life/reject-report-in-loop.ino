#define LED 13

int n = 0;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  Serial.println("Dusty has landed");
  Serial.println("Battery: 94%");
  n++;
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
