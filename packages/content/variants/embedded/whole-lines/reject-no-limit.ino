char line[64];
int length = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char letter = Serial.read();
    if (letter == '\n') {
      line[length] = '\0';
      Serial.print("You said: ");
      Serial.println(line);
      length = 0;
    } else {
      line[length] = letter;
      length++;
    }
  }
}
