#define BUTTON 12

int before = HIGH;
int changes = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (now != before) {
    changes++;
    if (now == LOW) {
      Serial.print("Presses: ");
      Serial.println(changes / 2 + 1);
    }
    before = now;
  }
}
