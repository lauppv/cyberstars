#define LED 13

void setup() {
  Serial.begin(9600);
  Serial.println("Slow blink started");
  backward();
}

void loop() {
  pinMode(LED, OUTPUT);
  digitalWrite(LED, HIGH);
  Serial.println("Light on");
  delay(1000);
  digitalWrite(LED, LOW);
  Serial.println("Light off");
  delay(1000);
}

// Dusty's wheels, from the first lesson

void forward() {
  wheels(HIGH, HIGH);
}

void backward() {
  wheels(LOW, HIGH);
}

void stop() {
  wheels(LOW, LOW);
}

void wheels(int direction, int power) {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, direction);
  digitalWrite(7, direction);
  digitalWrite(5, power);
  digitalWrite(6, power);
}
