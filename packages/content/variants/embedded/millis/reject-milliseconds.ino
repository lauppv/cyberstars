#define BUTTON 12

int before = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  delay(20);
  if (now == LOW && before == HIGH) {
    Serial.print("Awake: ");
    Serial.print(millis());
    Serial.println(" s");
  }
  before = now;
}
