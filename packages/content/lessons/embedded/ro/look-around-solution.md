```cpp
#define TRIG 9
#define ECHO 10
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void rotesteStanga() {
  mergi(-100, 100);
  delay(1957);
  mergi(0, 0);
  delay(400);
}

void rotesteDreapta() {
  mergi(100, -100);
  delay(1957);
  mergi(0, 0);
  delay(400);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);

  rotesteStanga();
  long stanga = distanta();
  rotesteDreapta();
  rotesteDreapta();
  long dreapta = distanta();

  if (stanga > dreapta) {
    rotesteStanga();
    rotesteStanga();
  }
  mergi(200, 200);
  delay(1417);
  mergi(0, 0);
}

void loop() {
}
```
