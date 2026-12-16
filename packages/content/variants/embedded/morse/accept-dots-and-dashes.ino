#define LED 13

void letter(const char *code) {
  for (int i = 0; code[i] != 0; i++) {
    if (i > 0) delay(200);
    digitalWrite(LED, HIGH);
    delay(code[i] == '-' ? 600 : 200);
    digitalWrite(LED, LOW);
  }
}

void setup() {
  pinMode(LED, OUTPUT);
  letter("---");
  delay(600);
  letter("-.-");
}

void loop() {
}
