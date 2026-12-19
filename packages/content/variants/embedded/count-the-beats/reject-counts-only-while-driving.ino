#define LED 13

int beat = 0;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  forward();
}

void loop() {
  beat++;
  digitalWrite(LED, HIGH);
  Serial.print("Beat ");
  Serial.println(beat);
  if (beat == 5) {
    stop();
    while (true) {
    }
  }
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
