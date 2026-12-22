```cpp
#define BATERIE A2
#define BATERIE_SLABA 20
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
  int procent = map(analogRead(BATERIE), 675, 859, 0, 100);
  procent = constrain(procent, 0, 100);
  Serial.print("Baterie: ");
  Serial.print(procent);
  Serial.println("%");

  if (procent <= BATERIE_SLABA) {
    mergi(0, 0);
  } else {
    mergi(200, 200);
  }
  delay(1000);
}
```
