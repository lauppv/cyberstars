```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void pleaca(int directie, int catTimp) {
  digitalWrite(DIR_STANGA, directie);
  digitalWrite(DIR_DREAPTA, directie);
  digitalWrite(VITEZA_STANGA, HIGH);
  digitalWrite(VITEZA_DREAPTA, HIGH);
  delay(catTimp);
  digitalWrite(VITEZA_STANGA, LOW);
  digitalWrite(VITEZA_DREAPTA, LOW);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);

  pleaca(HIGH, 1500);
  delay(500);
  pleaca(LOW, 1500);
}

void loop() {
}
```
