#define LED 13

unsigned long rounds = 0;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  rounds++;
  digitalWrite(LED, HIGH);
  Serial.println(rounds);
  rounds = 0;
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
}
