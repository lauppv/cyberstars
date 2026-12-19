#define LIGHT A0
#define STEP 100
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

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
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Serial.begin(9600);
  drive(100, 100);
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
      if (seconds == 10) {
        drive(0, 0);
      }
    }
  }
}
