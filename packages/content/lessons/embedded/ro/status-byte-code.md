#define BARA 8
#define BUTON 12

void mergiIncet() {
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
}

void opresteRotile() {
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);

  mergiIncet();
}

void loop() {

}
