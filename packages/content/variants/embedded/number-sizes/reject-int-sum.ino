void setup() {
  Serial.begin(9600);
  int days = 203;
  int hours = 24;
  int minutes = 60;
  long seconds = days * hours * minutes * 60;
  Serial.print("Trip: ");
  Serial.print(seconds);
  Serial.println(" seconds");
}

void loop() {
}
