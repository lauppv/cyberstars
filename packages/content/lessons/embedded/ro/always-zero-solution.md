```cpp
#define CALDURA A1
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

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int citire = analogRead(CALDURA);
  float volti = citire / 1023.0 * 5.0;
  float grade = (volti - 0.5) * 100;

  Serial.print(citire);
  Serial.print(" -> ");
  Serial.println(grade);

  if (grade > -30) {
    mergi(200, 200);
  } else {
    mergi(0, 0);
  }
  delay(1000);
}
```
