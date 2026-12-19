#define BUTTON 12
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


int before = HIGH;
int seconds = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
  drive(150, 150);
}

void loop() {
  if (millis() >= 8000) {
    drive(0, 0);
  }
  int now = digitalRead(BUTTON);
  if (now == LOW && before == HIGH) {
    Serial.print("Awake: ");
    Serial.print(seconds);
    Serial.println(" s");
  }
  before = now;
  delay(1000);
  seconds++;
}
