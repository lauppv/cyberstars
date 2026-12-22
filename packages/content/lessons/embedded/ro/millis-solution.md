```cpp
#define BUTON 12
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
#define TIMP_DE_MERS 8000

int anterior = HIGH;

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
  mergi(150, 150);
}

void loop() {
  if (millis() >= TIMP_DE_MERS) {
    mergi(0, 0);
  }

  int acum = digitalRead(BUTON);
  if (acum != anterior) {
    delay(20);
    acum = digitalRead(BUTON);
    if (acum == LOW && anterior == HIGH) {
      Serial.print("Treaz: ");
      Serial.print(millis() / 1000);
      Serial.println(" s");
    }
    anterior = acum;
  }
}
```
