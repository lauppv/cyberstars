#define BUMPER 8
#define BUTTON 12
#define LED 13

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUMPER, INPUT_PULLUP);
  pinMode(BUTTON, INPUT_PULLUP);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  Serial.begin(9600);
  while (digitalRead(BUTTON) == HIGH) {
  }
  Serial.println("Driving");
  digitalWrite(LED, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
  while (digitalRead(BUMPER) == HIGH) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  Serial.println("Touched a rock");
}

void loop() {
}
