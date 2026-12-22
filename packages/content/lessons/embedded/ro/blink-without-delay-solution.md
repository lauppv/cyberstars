```cpp
#define LED 13
#define BARA 8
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

unsigned long ultima = 0;
unsigned long ture = 0;
bool aprins = false;

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BARA, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  ture++;
  unsigned long acum = millis();
  if (acum - ultima >= 500) {
    ultima = acum;
    aprins = !aprins;
    digitalWrite(LED, aprins);
    if (aprins) {
      Serial.println(ture);
      ture = 0;
    }
  }

  if (digitalRead(BARA) == LOW) {
    mergi(0, 0);
  } else {
    mergi(70, 70);
  }
}
```
