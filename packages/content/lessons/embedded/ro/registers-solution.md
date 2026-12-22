```cpp
#define BIT_LED 5
#define BARA 8
#define BIT_BARA 0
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

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(BARA, INPUT_PULLUP);
  DDRB |= (1 << BIT_LED);
  mergi(70, 70);
}

void loop() {
  PORTB |= (1 << BIT_LED);
  PORTB &= ~(1 << BIT_LED);
  if ((PINB & (1 << BIT_BARA)) == 0) {
    mergi(0, 0);
  }
  delayMicroseconds(100);
}
```
