#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int beat = 0;
  beat++;
  digitalWrite(LED, HIGH);
  Serial.print("Beat ");
  Serial.println(beat);
  delay(200);
  digitalWrite(LED, LOW);
  delay(800);
}
