#define TRIG 9
#define ECHO 10

void spin(int degrees) {
  digitalWrite(4, degrees > 0);
  digitalWrite(7, degrees < 0);
  analogWrite(5, 150);
  analogWrite(6, 150);
  delay(abs(degrees) * 14.5);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(500);
}

long look() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  spin(90);
  long right = look();
  spin(-180);
  long left = look();
  if (right > left) spin(180);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 255);
  analogWrite(6, 255);
  delay(1110);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
