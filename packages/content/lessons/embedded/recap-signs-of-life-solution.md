```cpp
#define LED 13

int signalNumber = 0;

void flash() {
  digitalWrite(LED, HIGH);
  delay(100);
  digitalWrite(LED, LOW);
  delay(100);
}

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Dusty has landed");
  Serial.println("Battery: 94%");
}

void loop() {
  signalNumber++;
  Serial.print("Signal ");
  Serial.println(signalNumber);
  flash();
  flash();
  flash();
  delay(1400);
}
```
