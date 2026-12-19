#define BUMPER 8
#define BUTTON 12

void driveSlowly() {
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
}

void stopWheels() {
  analogWrite(5, 0);
  analogWrite(6, 0);
}

int last = -1;

void setup() {
  Serial.begin(9600);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  driveSlowly();
}

void loop() {
  int status = 4 + !digitalRead(BUTTON) + 2 * !digitalRead(BUMPER);
  if (status >= 6) stopWheels();
  if (status != last) {
    Serial.println(status);
    last = status;
  }
  delay(10);
}
