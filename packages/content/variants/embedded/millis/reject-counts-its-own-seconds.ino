#define BUTTON 12

int before = HIGH;
int seconds = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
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
