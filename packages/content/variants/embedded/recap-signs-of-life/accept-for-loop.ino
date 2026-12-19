#define LED 13

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
  Serial.println("Dusty has landed");
  Serial.println("Battery: 94%");
  for (int n = 1; ; n++) {
    Serial.print("Signal ");
    Serial.println(n);
    if (n <= 2) {
      forward();
    } else if (n <= 4) {
      backward();
    } else {
      stop();
    }
    for (int i = 0; i < 3; i++) {
      digitalWrite(LED, HIGH);
      delay(100);
      digitalWrite(LED, LOW);
      delay(100);
    }
    delay(1400);
  }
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
