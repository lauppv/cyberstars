```cpp
#define MAX_LITERE 20
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

char linie[MAX_LITERE + 1];
int lungime = 0;

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

void pas(char litera) {
  if (litera == 'F') {
    mergi(150, 150);
  } else if (litera == 'B') {
    mergi(-150, -150);
  } else {
    return;
  }
  delay(300);
  mergi(0, 0);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char litera = Serial.read();
    if (litera == '\n') {
      linie[lungime] = '\0';
      Serial.print("Route: ");
      Serial.println(linie);
      for (int i = 0; linie[i] != '\0'; i++) {
        pas(linie[i]);
      }
      lungime = 0;
    } else if (lungime < MAX_LITERE) {
      linie[lungime] = litera;
      lungime++;
    }
  }
}
```
