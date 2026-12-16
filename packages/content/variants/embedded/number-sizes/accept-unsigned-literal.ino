unsigned long total = 203UL * 24 * 60 * 60;

void setup() {
  Serial.begin(9600);
  Serial.print("Trip: ");
  Serial.print(total);
  Serial.print(" seconds\n");
}

void loop() {
}
