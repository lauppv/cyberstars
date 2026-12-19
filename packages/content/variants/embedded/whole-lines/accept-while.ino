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

void step(char letter) {
  if (letter == 'F') {
    drive(150, 150);
  } else if (letter == 'B') {
    drive(-150, -150);
  } else {
    return;
  }
  delay(300);
  drive(0, 0);
}

char b[21];
byte n = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  while (Serial.available()) {
    int c = Serial.read();
    if (c == 10) {
      b[n] = 0;
      n = 0;
      Serial.println(String("Route: ") + b);
      for (char *p = b; *p; p++) step(*p);
    } else if (n < 20) {
      b[n++] = c;
    }
  }
}
