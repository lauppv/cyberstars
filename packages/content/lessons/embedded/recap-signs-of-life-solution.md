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

  if (signalNumber == 1) {
    forward();
  }
  if (signalNumber == 3) {
    backward();
  }
  if (signalNumber == 5) {
    stop();
  }

  flash();
  flash();
  flash();
  delay(1400);
}

// Dusty's wheels, from the first lesson

void forward() {
  wheels(HIGH, HIGH);
}

void backward() {
  wheels(LOW, HIGH);
}

void stop() {
  wheels(LOW, LOW);
}

void wheels(int direction, int power) {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, direction);
  digitalWrite(7, direction);
  digitalWrite(5, power);
  digitalWrite(6, power);
}
```
