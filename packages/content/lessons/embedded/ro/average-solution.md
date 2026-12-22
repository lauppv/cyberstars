```cpp
#define LUMINA A0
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
  long suma = 0;
  for (int i = 0; i < 20; i++) {
    suma = suma + analogRead(LUMINA);
    delay(50);
  }
  int medie = suma / 20;
  Serial.println(medie);
  mergi(medie / 4, medie / 4);
}
```
