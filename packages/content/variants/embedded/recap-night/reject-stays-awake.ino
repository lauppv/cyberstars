int n = 0;
bool morning = false;
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  delay(1000);
  if (morning) return;
  n++;
  if (analogRead(A0) > 512) {
    morning = true;
    digitalWrite(13, HIGH);
    Serial.println("Good morning");
  } else if (n % 5 == 0) {
    Serial.println(analogRead(A1) * 500.0 / 1023 - 50, 0);
  }
}
