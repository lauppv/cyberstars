#define LED 13
#define BUMPER 8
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

unsigned long rounds = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  rounds++;
  digitalWrite(LED, HIGH);
  Serial.println(rounds);
  rounds = 0;
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
  if (digitalRead(BUMPER) == LOW) {
    drive(0, 0);
  } else {
    drive(70, 70);
  }
}
