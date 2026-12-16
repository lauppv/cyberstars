#define BUMPER 8
#define BUTTON 12

void setup() {
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  uint8_t status = 1 << 2;
  if (digitalRead(BUTTON) == LOW) status |= 1 << 1;
  if (digitalRead(BUMPER) == LOW) status |= 1 << 0;
  Serial.println(status);
  delay(1000);
}
