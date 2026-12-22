```cpp
#define ROATA_STANGA 2
#define CM_PE_PULS 4.08
#define MAX_LITERE 20

char linie[MAX_LITERE + 1];
int lungime = 0;
volatile int pulsuri = 0;
long parcurs = 0;    // pulsuri parcurse inainte

void numara() {
  pulsuri++;
}

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void misca(int stanga, int dreapta, int cate) {
  pulsuri = 0;
  mergi(stanga, dreapta);
  while (pulsuri < cate) {
  }
  mergi(0, 0);
  delay(500);
}

void asculta() {
  if (strcmp(linie, "REPORT") == 0) {
    Serial.print("Parcurs: ");
    Serial.println(parcurs * CM_PE_PULS, 0);
    return;
  }
  if (strcmp(linie, "RIGHT") == 0) {
    misca(100, -100, 16);
    Serial.println("OK");
    return;
  }
  if (strcmp(linie, "LEFT") == 0) {
    misca(-100, 100, 16);
    Serial.println("OK");
    return;
  }
  if (strncmp(linie, "DRIVE ", 6) == 0) {
    int cm = atoi(linie + 6);
    if (cm >= 1 && cm <= 200) {
      misca(120, 120, cm / CM_PE_PULS - 1);
      parcurs = parcurs + pulsuri;
      Serial.println("OK");
      return;
    }
  }
  Serial.println("ERROR");
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(ROATA_STANGA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char litera = Serial.read();
    if (litera == '\n') {
      linie[lungime] = '\0';
      lungime = 0;
      asculta();
    } else if (lungime < MAX_LITERE) {
      linie[lungime] = litera;
      lungime++;
    }
  }
}
```
