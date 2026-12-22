```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

#define CALDURA A1
#define BARA 8
#define BUTON 12
#define LED 13
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

int vizite = 0;
bool aFostApasat = false;

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

ISR(WDT_vect) {
}

void dormiOSecunda() {
  noInterrupts();
  wdt_reset();
  WDTCSR = (1 << WDCE) | (1 << WDE);
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);
  interrupts();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}

ISR(PCINT0_vect) {
}

float temperatura() {
  float volti = analogRead(CALDURA) * 5.0 / 1023;
  return (volti - 0.5) * 100;
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(BARA, INPUT_PULLUP);
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);

  mergi(70, 70);
  while (digitalRead(BARA) == HIGH) {
  }
  mergi(0, 0);
}

void loop() {
  dormiOSecunda();
  delay(20);    // butonul tremura

  bool apasat = digitalRead(BUTON) == LOW;
  if (apasat && !aFostApasat) {
    vizite++;
    Serial.print("Vizita ");
    Serial.print(vizite);
    Serial.print(": ");
    Serial.println(temperatura(), 0);
    Serial.flush();
  }
  aFostApasat = apasat;

  if (temperatura() < -30) {
    digitalWrite(LED, HIGH);
  }
  if (temperatura() > -25) {
    digitalWrite(LED, LOW);
  }
}
```
