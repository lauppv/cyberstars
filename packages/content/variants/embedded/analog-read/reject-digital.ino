#define LIGHT A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(digitalRead(LIGHT));
  delay(500);
}
