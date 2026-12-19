#define CM_PER_PULSE 4.08
volatile int pulses = 0;
int sum = 0, check = 0, cm = 0;
bool star = false;

void count() {
  pulses++;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  attachInterrupt(0, count, RISING);
  Serial.begin(9600);
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c == '\n') {
    bool good = star && (sum % 256) == check;
    Serial.println(good ? "OK" : "DAMAGED");
    if (good) {
      pulses = 0;
      digitalWrite(4, HIGH);
      digitalWrite(7, HIGH);
      analogWrite(5, 100);
      analogWrite(6, 100);
      while (pulses < cm / CM_PER_PULSE) {
      }
      analogWrite(5, 0);
      analogWrite(6, 0);
    }
    sum = check = cm = 0;
    star = false;
  } else if (c == '*') {
    star = true;
  } else if (star) {
    check = check * 10 + c - '0';
  } else {
    sum += c;
    if (c >= '0' && c <= '9') cm = cm * 10 + c - '0';
  }
}
