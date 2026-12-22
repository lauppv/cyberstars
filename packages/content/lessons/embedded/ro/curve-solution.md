```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  digitalWrite(DIR_STANGA, HIGH);
  digitalWrite(DIR_DREAPTA, HIGH);

  // Cercul exterior 1.94 m, cel interior 1.06 m: partea din interior primeste 0.55 din putere
  analogWrite(VITEZA_STANGA, 200);
  analogWrite(VITEZA_DREAPTA, 110);
  delay(8650);
  analogWrite(VITEZA_STANGA, 0);
  analogWrite(VITEZA_DREAPTA, 0);
}

void loop() {
}
```
