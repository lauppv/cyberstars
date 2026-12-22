#define TRIG 9
#define ECHO 10
#define BUTON 12
#define LED 13

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {

}
