```cpp
#define TRIG 9
#define ECHO 10
#define BUTON 12
#define LED 13

enum Stare { PATRULA, SE_ODIHNESTE };
Stare stare = PATRULA;

unsigned long ultimaClipire = 0;
unsigned long ultimaPrivire = 0;
unsigned long ultimulRaport = 0;
unsigned long schimbatLa = 0;
int buton = HIGH;

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void clipeste() {
  if (millis() - ultimaClipire >= 250) {
    ultimaClipire = millis();
    digitalWrite(LED, !digitalRead(LED));
  }
}

void priveste() {
  if (millis() - ultimaPrivire >= 50) {
    ultimaPrivire = millis();
    if (distanta() < 70) {
      mergi(130, -130);
    } else {
      mergi(180, 180);
    }
  }
}

void raporteaza() {
  if (millis() - ultimulRaport >= 2000) {
    ultimulRaport = ultimulRaport + 2000;
    Serial.print("Timp: ");
    Serial.print(ultimulRaport / 1000);
    Serial.println(" s");
  }
}

bool apasat() {
  int vazut = digitalRead(BUTON);
  if (vazut != buton && millis() - schimbatLa >= 20) {
    buton = vazut;
    schimbatLa = millis();
    return buton == LOW;
  }
  return false;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  raporteaza();

  switch (stare) {
    case PATRULA:
      clipeste();
      priveste();
      if (apasat()) {
        mergi(0, 0);
        digitalWrite(LED, LOW);
        stare = SE_ODIHNESTE;
      }
      break;

    case SE_ODIHNESTE:
      if (apasat()) {
        stare = PATRULA;
      }
      break;
  }
}
```
