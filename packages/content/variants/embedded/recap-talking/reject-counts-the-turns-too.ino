#define CM_PER_PULSE 4.08
char line[21];
int length = 0;
volatile int pulses = 0;
long driven = 0;

void count() {
  pulses++;
}

void move(int left, int right, int howMany) {
  pulses = 0;
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, abs(left));
  analogWrite(6, abs(right));
  while (pulses < howMany) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(500);
  driven += pulses;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  Serial.begin(9600);
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c != '\n') {
    if (length < 20) line[length++] = c;
    return;
  }
  line[length] = 0;
  length = 0;
  int cm = strncmp(line, "DRIVE ", 6) ? 0 : atoi(line + 6);
  if (!strcmp(line, "REPORT")) {
    Serial.print("Driven: ");
    Serial.println(driven * CM_PER_PULSE, 0);
  } else if (!strcmp(line, "RIGHT")) {
    move(100, -100, 16);
    Serial.println("OK");
  } else if (!strcmp(line, "LEFT")) {
    move(-100, 100, 16);
    Serial.println("OK");
  } else if (cm >= 1 && cm <= 200) {
    move(120, 120, cm / CM_PER_PULSE - 1);
    Serial.println("OK");
  } else {
    Serial.println("ERROR");
  }
}
