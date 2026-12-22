```cpp
#define BARA 8
#define BUTON 12
#define LED 13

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

void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(BARA, INPUT_PULLUP);
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);

  while (digitalRead(BUTON) == HIGH) {
  }
  Serial.println("Am plecat");
  digitalWrite(LED, HIGH);
  mergiIncet();

  while (digitalRead(BARA) == HIGH) {
  }
  opresteRotile();
  digitalWrite(LED, LOW);
  Serial.println("Am atins o stanca");
}

void loop() {
}
```
