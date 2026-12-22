```cpp
#define LUMINA A0
#define PAS 100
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
int pasi = 0;
int secunde = 0;
int lumina = 0;

void masoaraLumina() {
  long suma = 0;
  for (int i = 0; i < 10; i++) {
    suma = suma + analogRead(LUMINA);
    delay(3);
  }
  lumina = suma / 10;
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  Serial.begin(9600);
  mergi(100, 100);
}

void loop() {
  masoaraLumina();

  unsigned long acum = millis();
  if (acum - ultima >= PAS) {
    ultima = ultima + PAS;
    pasi++;
    if (pasi == 10) {
      pasi = 0;
      secunde++;
      Serial.print("Secunda: ");
      Serial.println(secunde);
      if (secunde == 10) {
        mergi(0, 0);
      }
    }
  }
}
```
