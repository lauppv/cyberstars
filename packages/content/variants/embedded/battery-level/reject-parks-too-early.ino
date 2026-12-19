#define BATTERY A2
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

bool parked = false;

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int percent = constrain(map(analogRead(BATTERY), 675, 859, 0, 100), 0, 100);
  Serial.print("Battery: ");
  Serial.print(percent);
  Serial.println("%");
  if (percent <= 30) {
    parked = true;
  }
  drive(parked ? 0 : 200, parked ? 0 : 200);
  delay(1000);
}
