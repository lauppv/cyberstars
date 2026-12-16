const int light = A0;
int reading;

void setup() {
  pinMode(light, INPUT);
  Serial.begin(9600);
}

void loop() {
  reading = analogRead(light);
  Serial.println(reading);
  delay(500);
}
