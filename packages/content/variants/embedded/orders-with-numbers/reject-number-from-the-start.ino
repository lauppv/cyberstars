#define LEFT_WHEEL 2
#define CM_PER_PULSE 4.08
#define MAX_LETTERS 20

char line[MAX_LETTERS + 1];
int length = 0;
volatile int pulses = 0;

void count() {
  pulses++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char letter = Serial.read();
    if (letter == '\n') {
      line[length] = '\0';
      length = 0;
      int target = atoi(line) / CM_PER_PULSE;
      pulses = 0;
      digitalWrite(4, HIGH);
      digitalWrite(7, HIGH);
      analogWrite(5, 100);
      analogWrite(6, 100);
      while (pulses < target) {
      }
      analogWrite(5, 0);
      analogWrite(6, 0);
      Serial.println("Done");
    } else if (length < MAX_LETTERS) {
      line[length++] = letter;
    }
  }
}
