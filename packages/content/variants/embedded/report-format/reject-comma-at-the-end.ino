int second = 0;

void setup() {
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  delay(1000);
  second++;
  Serial.println(String(second) + "," + analogRead(A0) + "," + analogRead(A1) + "," + !digitalRead(12) + ",");
}
