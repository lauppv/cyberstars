void field(const char *name, int value, const char *unit) {
  Serial.print(name);
  Serial.print(": ");
  Serial.print(value);
  Serial.print(unit);
}

void testDrive() {
  forward();
  delay(1000);
  backward();
  delay(1000);
  stop();
}

void setup() {
  testDrive();
  Serial.begin(9600);
  field("Battery", 87, "%, ");
  field("temperature", -12, " C, ");
  field("wheels", 6, "");
  Serial.println();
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
