#define MAX_LETTERS 20
char line[MAX_LETTERS + 1];
int length = 0;
volatile int pulses = 0;

void count() {
  pulses++;
}

void obey() {
  bool on = !strcmp(line, "LED ON"), off = !strcmp(line, "LED OFF");
  bool d = !strncmp(line, "DRIVE ", 6);
  long cm = d ? atol(line + 6) : 0;
  if (!on && !off && (!d || cm < 1 || cm > 200)) {
    Serial.println("ERROR");
    return;
  }
  Serial.println("OK");
  if (on) digitalWrite(13, HIGH);
  if (off) digitalWrite(13, LOW);
  if (!d) return;
  pulses = 0;
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 120);
  analogWrite(6, 120);
  while (pulses < cm / 4.08 - 1) delay(1);
  analogWrite(5, 0);
  analogWrite(6, 0);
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
