#define BUTTON 12

int before = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (before == LOW && now == HIGH) {
    Serial.println("Hello!");
  }
  before = now;
}
