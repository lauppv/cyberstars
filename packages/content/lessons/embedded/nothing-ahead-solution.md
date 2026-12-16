```cpp
#define TRIG 9
#define ECHO 10

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  long cm = distance();
  if (cm > 400) {
    Serial.println("Clear");
  } else {
    Serial.print("Rock: ");
    Serial.print(cm);
    Serial.println(" cm");
  }
  delay(500);
}
```
