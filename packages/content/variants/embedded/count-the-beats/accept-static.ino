#define LED 13

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
}

void loop() {
  static int n = 1;
  digitalWrite(LED, HIGH);
  Serial.println("Beat " + String(n++));
  delay(200);
  digitalWrite(LED, LOW);
  delay(800);
}
