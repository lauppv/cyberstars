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

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  long cm = distanta();
  if (cm > 400) {
    Serial.println("Liber");
    mergi(60, -60);
  } else {
    mergi(0, 0);
    Serial.print("Stanca: ");
    Serial.print(cm);
    Serial.println(" cm");
  }
  delay(500);
}
```
