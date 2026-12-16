const int led = 13;
int state = LOW;

void setup() {
  pinMode(led, OUTPUT);
}

void loop() {
  state = !state;
  digitalWrite(led, state);
  delay(1000 / 4);
}
