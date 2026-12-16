#define LIGHT A0
int reading;

void setup() {
  Serial.begin(9600);
  reading = analogRead(LIGHT);
}

void loop() {
  Serial.println(reading);
  delay(500);
}
