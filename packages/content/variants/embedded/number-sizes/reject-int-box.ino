void setup() {
  Serial.begin(9600);
  long distance = 7200;
  int time = distance * 1000 / 900 * 10;
  Serial.print("Driving for ");
  Serial.print(time / 10);
  Serial.println(" ms");

  forward();
  delay(time / 10);
  stop();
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
