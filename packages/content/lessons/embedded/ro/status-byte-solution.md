```cpp
#define BARA 8
#define BUTON 12

void mergiIncet() {
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
}

void opresteRotile() {
  analogWrite(5, 0);
  analogWrite(6, 0);
}

uint8_t trimis = 0;

void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(BARA, INPUT_PULLUP);
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
  mergiIncet();
}

void loop() {
  uint8_t status = 1 << 2;
  if (digitalRead(BUTON) == LOW) {
    status = status | (1 << 0);
  }
  if (digitalRead(BARA) == LOW) {
    status = status | (1 << 1);
  }

  if (status & (1 << 1)) {
    opresteRotile();
  }

  if (status != trimis) {
    Serial.println(status);
    trimis = status;
  }
  delay(20);
}
```
