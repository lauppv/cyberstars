```cpp
#define LUMINA A0
#define CALDURA A1
#define INTUNERIC 300
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

unsigned long ultima = 0;
bool merge = false;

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
  if (analogRead(LUMINA) < INTUNERIC) {
    mergi(0, 0);
    merge = false;
  } else {
    mergi(200, 200);
    merge = true;
  }

  if (millis() - ultima >= 1000) {
    ultima = ultima + 1000;
    Serial.print(ultima / 1000);
    Serial.print(",");
    Serial.print(analogRead(LUMINA));
    Serial.print(",");
    Serial.print(analogRead(CALDURA));
    Serial.print(",");
    Serial.println(merge ? 1 : 0);
  }
}
```
