unsigned long driveTime = 7200UL * 1000 / 900;

void setup() {
  Serial.begin(9600);
  Serial.print("Driving for ");
  Serial.print(driveTime);
  Serial.print(" ms\n");
  forward();
  delay(driveTime);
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
