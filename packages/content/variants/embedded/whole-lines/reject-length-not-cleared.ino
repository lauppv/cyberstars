char line[100];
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
    } else if (length < 99) {
      line[length] = letter;
      length++;
    }
  }
}
