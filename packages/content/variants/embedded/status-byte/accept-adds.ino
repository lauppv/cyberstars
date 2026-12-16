#define BUMPER 8
#define BUTTON 12

void setup() {
  Serial.begin(9600);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
}

void loop() {
  int status = 4 + !digitalRead(BUTTON) + 2 * !digitalRead(BUMPER);
  Serial.println(status);
  delay(1000);
}
