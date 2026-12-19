#define LED 13

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
  forward();
}

void loop() {
  static int n = 1;
  digitalWrite(LED, HIGH);
  if (n >= 5) stop();
  Serial.println("Beat " + String(n++));
  delay(200);
  digitalWrite(LED, LOW);
  delay(800);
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
