#define BUTON 12
#define LED 13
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

unsigned long ultimaClipire = 0;
unsigned long schimbatLa = 0;
int stare = HIGH;

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
  mergi(150, 150);
}

void loop() {
  unsigned long acum = millis();

  if (acum - ultimaClipire >= 1000) {
    digitalWrite(LED, HIGH);
    delay(1000);
    digitalWrite(LED, LOW);
    ultimaClipire = millis();
  }

  int vazut = digitalRead(BUTON);
  if (vazut != stare && acum - schimbatLa >= 20) {
    stare = vazut;
    schimbatLa = acum;
    if (stare == LOW) {
      Serial.println("Te aud");
      mergi(0, 0);
    }
  }
}
