```cpp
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

uint8_t sumOf(const char text[]) {
  uint8_t sum = 0;
  for (int i = 0; text[i] != '\0'; i++) {
    sum = sum + text[i];
  }
  return sum;
}

void obey() {
  char *star = strchr(line, '*');
  if (star == NULL) {
    Serial.println("DAMAGED");
    return;
  }
  *star = '\0';
  if (atoi(star + 1) != sumOf(line)) {
    Serial.println("DAMAGED");
    return;
  }
  Serial.println("OK");
  if (strncmp(line, "DRIVE ", 6) == 0) {
    driveCentimetres(atoi(line + 6));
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
```
