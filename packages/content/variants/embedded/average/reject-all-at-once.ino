#define LIGHT A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  long sum = 0;
  for (int i = 0; i < 20; i++) sum = sum + analogRead(LIGHT);
  Serial.println(sum / 20);
  delay(1000);
}
