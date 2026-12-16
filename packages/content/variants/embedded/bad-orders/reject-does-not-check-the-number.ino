#define MAX_LETTERS 20
char line[MAX_LETTERS + 1];
int length = 0;
volatile int pulses = 0;

void count() {
  pulses++;
}

void obey() {
  if (!strcmp(line, "LED ON")) {
    Serial.println("OK");
    digitalWrite(13, HIGH);
  } else if (!strcmp(line, "LED OFF")) {
    Serial.println("OK");
    digitalWrite(13, LOW);
  } else if (!strncmp(line, "DRIVE ", 6)) {
    Serial.println("OK");
    pulses = 0;
    digitalWrite(4, HIGH);
    digitalWrite(7, HIGH);
    analogWrite(5, 100);
    analogWrite(6, 100);
    while (pulses < atoi(line + 6) / 4.08) delay(1);
    analogWrite(5, 0);
    analogWrite(6, 0);
  } else {
    Serial.println("ERROR");
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(13, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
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
