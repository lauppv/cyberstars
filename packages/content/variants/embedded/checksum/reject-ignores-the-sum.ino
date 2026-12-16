#define LED 13
#define MAX_LETTERS 30

char line[MAX_LETTERS + 1];
int length = 0;

void obey() {
  if (strncmp(line, "LED ON*", 7) == 0) {
    digitalWrite(LED, HIGH);
    Serial.println("OK");
  } else if (strncmp(line, "LED OFF*", 8) == 0) {
    digitalWrite(LED, LOW);
    Serial.println("OK");
  } else {
    Serial.println("DAMAGED");
  }
}

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char letter = Serial.read();
    if (letter == '\n') {
      line[length] = '\0';
      length = 0;
      obey();
    } else if (length < MAX_LETTERS) {
      line[length++] = letter;
    }
  }
}
