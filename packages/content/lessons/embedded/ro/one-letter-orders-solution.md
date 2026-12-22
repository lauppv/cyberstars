```cpp
void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char ordin = Serial.read();
    switch (ordin) {
      case 'F':
        mergi(100, 100);
        break;
      case 'B':
        mergi(-100, -100);
        break;
      case 'S':
        mergi(0, 0);
        break;
    }
  }
}
```
