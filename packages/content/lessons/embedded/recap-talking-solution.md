```cpp
#define LEFT_WHEEL 2
#define CM_PER_PULSE 4.08
#define MAX_LETTERS 20

char line[MAX_LETTERS + 1];
int length = 0;
volatile int pulses = 0;
long driven = 0;    // pulses driven forward

void count() {
  pulses++;
}

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

void move(int left, int right, int howMany) {
  pulses = 0;
  drive(left, right);
  while (pulses < howMany) {
  }
  drive(0, 0);
  delay(500);
}

void obey() {
  if (strcmp(line, "REPORT") == 0) {
    Serial.print("Driven: ");
    Serial.println(driven * CM_PER_PULSE, 0);
    return;
  }
  if (strcmp(line, "RIGHT") == 0) {
    move(100, -100, 16);
    Serial.println("OK");
    return;
  }
  if (strcmp(line, "LEFT") == 0) {
    move(-100, 100, 16);
    Serial.println("OK");
    return;
  }
  if (strncmp(line, "DRIVE ", 6) == 0) {
    int cm = atoi(line + 6);
    if (cm >= 1 && cm <= 200) {
      move(120, 120, cm / CM_PER_PULSE - 1);
      driven = driven + pulses;
      Serial.println("OK");
      return;
    }
  }
  Serial.println("ERROR");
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
