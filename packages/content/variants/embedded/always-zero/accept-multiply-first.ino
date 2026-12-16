#define HEAT A1

void setup() {
  Serial.begin(9600);
}

void loop() {
  int reading = analogRead(HEAT);
  float volts = reading * 5.0 / 1023;
  float degrees = (volts - 0.5) * 100;

  Serial.print(reading);
  Serial.print(" -> ");
  Serial.println(degrees);
  delay(1000);
}
