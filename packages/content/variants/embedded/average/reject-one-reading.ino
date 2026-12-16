#define LIGHT A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  delay(1000);
  Serial.println(analogRead(LIGHT));
}
