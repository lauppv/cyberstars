#define LEFT_WHEEL 2
#define CM_PER_PULSE 4.08
#define MAX_LETTERS 30

char line[MAX_LETTERS + 1];
int length = 0;
volatile int pulses = 0;

void count() {
  pulses++;
}

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void driveCentimetres(int cm) {
  int target = cm / CM_PER_PULSE;
  pulses = 0;
  drive(100, 100);
  while (pulses < target) {
  }
  drive(0, 0);
  delay(500);
}

void obey() {
  if (strncmp(line, "DRIVE ", 6) == 0 && strchr(line, '*') != NULL) {
    Serial.println("OK");
    driveCentimetres(atoi(line + 6));
  } else {
    Serial.println("DAMAGED");
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LEFT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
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
      line[length] = letter;
      length++;
    }
  }
}
