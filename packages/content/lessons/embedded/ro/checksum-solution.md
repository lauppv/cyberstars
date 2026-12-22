```cpp
#define ROATA_STANGA 2
#define CM_PE_PULS 4.08
#define MAX_LITERE 30

char linie[MAX_LITERE + 1];
int lungime = 0;
volatile int pulsuri = 0;

void numara() {
  pulsuri++;
}

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void mergiCentimetri(int cm) {
  int tinta = cm / CM_PE_PULS;
  pulsuri = 0;
  mergi(100, 100);
  while (pulsuri < tinta) {
  }
  mergi(0, 0);
  delay(500);
}

uint8_t sumaLui(const char text[]) {
  uint8_t suma = 0;
  for (int i = 0; text[i] != '\0'; i++) {
    suma = suma + text[i];
  }
  return suma;
}

void asculta() {
  char *stea = strchr(linie, '*');
  if (stea == NULL) {
    Serial.println("DAMAGED");
    return;
  }
  *stea = '\0';
  if (atoi(stea + 1) != sumaLui(linie)) {
    Serial.println("DAMAGED");
    return;
  }
  Serial.println("OK");
  if (strncmp(linie, "DRIVE ", 6) == 0) {
    mergiCentimetri(atoi(linie + 6));
  }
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
