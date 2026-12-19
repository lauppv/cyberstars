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

bool on = false;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  float battery = analogRead(A2) * 10.0 / 1023;
  bool low = battery < 6.6 + 0.2 * 1.8;
  if (low) {
    on = false;
    Serial.println("Battery low");
  } else {
    float light = analogRead(A0) / 10.23;
    if (light < 30) on = true;
    if (light > 40) on = false;
    Serial.print("Light: ");
    Serial.print((int)light);
    Serial.print("%, temperature: ");
    Serial.println(analogRead(A1) * 500.0 / 1023 - 50);
  }
  digitalWrite(13, on);
  int power = (low || on) ? 0 : 200;
  drive(power, power);
  delay(1000);
}
