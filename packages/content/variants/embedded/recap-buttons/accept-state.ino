#define BUMPER 8
#define BUTTON 12
#define LED 13

int state = 0;

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  Serial.begin(9600);
}

void wheels(int power) {
  analogWrite(5, power);
  analogWrite(6, power);
}

void loop() {
  if (state == 0 && digitalRead(BUTTON) == LOW) {
    state = 1;
    Serial.println("Driving");
    digitalWrite(LED, HIGH);
    wheels(75);
  } else if (state == 1 && digitalRead(BUMPER) == LOW) {
    state = 2;
    wheels(0);
    digitalWrite(LED, LOW);
    Serial.println("Touched a rock");
  }
}
