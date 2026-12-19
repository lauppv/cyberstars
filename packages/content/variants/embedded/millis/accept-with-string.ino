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

bool down = false;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  drive(150, 150);
}

void loop() {
  if (millis() >= 8000) {
    drive(0, 0);
  }
  bool pressed = digitalRead(12) == LOW;
  if (pressed && !down) {
    unsigned long seconds = millis() / 1000UL;
    Serial.println("Awake: " + String(seconds) + " s");
  }
  down = pressed;
  delay(15);
}
