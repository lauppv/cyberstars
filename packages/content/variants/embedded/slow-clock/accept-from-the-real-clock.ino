#define LIGHT A0
#define STEP 100

unsigned long last = 0;
int steps = 0;
int seconds = 0;
int light = 0;

void measureLight() {
  long sum = 0;
  for (int i = 0; i < 10; i++) {
    sum = sum + analogRead(LIGHT);
    delay(3);
  }
  light = sum / 10;
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  measureLight();

  unsigned long now = millis();
  if (now - last >= STEP) {
    last += now - last - (now - last) % STEP;
    steps++;
    if (steps == 10) {
      steps = 0;
      seconds++;
      Serial.print("Second: ");
      Serial.println(seconds);
    }
  }
}
