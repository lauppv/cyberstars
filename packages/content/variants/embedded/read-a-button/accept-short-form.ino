const int button = 12;
const int led = 13;

void setup() {
  pinMode(led, OUTPUT);
  pinMode(button, INPUT_PULLUP);
}

void loop() {
  digitalWrite(led, !digitalRead(button));
}
