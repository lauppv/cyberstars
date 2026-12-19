void setup() {
  Serial.begin(9600);
  backward();
  delay(2000);
  stop();
  delay(100);
  Serial.print("Hello, base. ");
  Serial.print("This is Dusty.\n");
}

void loop() {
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
