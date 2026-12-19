```cpp
int battery = 87;
int temperature = -12;
int wheelCount = 6;

void setup() {
  forward();
  delay(1000);
  backward();
  delay(1000);
  stop();

  Serial.begin(9600);
  Serial.print("Battery: ");
  Serial.print(battery);
  Serial.print("%, temperature: ");
  Serial.print(temperature);
  Serial.print(" C, wheels: ");
  Serial.println(wheelCount);
}

void loop() {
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
