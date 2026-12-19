#define BUTTON 12
#define LED 13
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

unsigned long last = 0;
int before = HIGH, n = 0;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (millis() - last >= 500) {
    last = millis();
    digitalWrite(LED, !digitalRead(LED));
  }
  int now = digitalRead(BUTTON);
  if (now == LOW && before == HIGH) {
    n++;
    Serial.print("Presses: ");
    Serial.println(n);
    int power = n % 2 == 1 ? 150 : 0;
    drive(power, power);
  }
  before = now;
}
