```cpp
#define LUMINA A0
#define CALDURA A1
#define BATERIE A2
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

float temperatura() {
  float volti = analogRead(CALDURA) * 5.0 / 1023;
  return (volti - 0.5) / 0.01;
}

int procentLumina() {
  return map(analogRead(LUMINA), 0, 1023, 0, 100);
}

int procentBaterie() {
  return constrain(map(analogRead(BATERIE), 675, 859, 0, 100), 0, 100);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (procentBaterie() < 20) {
    Serial.println("Baterie slaba");
    digitalWrite(LED, LOW);
    mergi(0, 0);
  } else {
    int lumina = procentLumina();
    Serial.print("Lumina: ");
    Serial.print(lumina);
    Serial.print("%, temperatura: ");
    Serial.println(temperatura());

    if (lumina < 30) {
      mergi(0, 0);
      digitalWrite(LED, HIGH);
    } else if (lumina > 40) {
      digitalWrite(LED, LOW);
      mergi(200, 200);
    }
  }
  delay(1000);
}
```
