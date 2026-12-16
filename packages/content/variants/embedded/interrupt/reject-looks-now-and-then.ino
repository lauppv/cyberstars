int l = 0, r = 0;

void setup() {
  Serial.begin(9600);
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 180);
  analogWrite(6, 90);
  int bl = LOW, br = LOW;
  for (int i = 0; i < 60; i++) {
    int nl = digitalRead(2), nr = digitalRead(3);
    if (nl && !bl) l++;
    if (nr && !br) r++;
    bl = nl;
    br = nr;
    delay(50);
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(1000);
  Serial.println("Left: " + String(l));
  Serial.println("Right: " + String(r));
}

void loop() {
}
