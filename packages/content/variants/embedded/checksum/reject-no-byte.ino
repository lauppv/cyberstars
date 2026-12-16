#define LED 13
#define MAX_LETTERS 30

char line[MAX_LETTERS + 1];
int length = 0;

void obey() {
  char *star = strchr(line, '*');
  if (star == NULL) {
    Serial.println("DAMAGED");
    return;
  }
  *star = '\0';
  int sum = 0;
  for (int i = 0; line[i]; i++) sum += line[i];
  if (atoi(star + 1) != sum) {
    Serial.println("DAMAGED");
    return;
  }
  Serial.println("OK");
  digitalWrite(LED, strcmp(line, "LED ON") == 0);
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
