char b[21];
byte n = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  while (Serial.available()) {
    int c = Serial.read();
    if (c == 10) {
      b[n] = 0;
      n = 0;
      Serial.println(String("You said: ") + b);
    } else if (n < 20) {
      b[n++] = c;
    }
  }
}
