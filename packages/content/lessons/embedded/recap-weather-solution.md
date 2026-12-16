```cpp
#define LIGHT A0
#define HEAT A1
#define BATTERY A2
#define LED 13

float temperature() {
  float volts = analogRead(HEAT) * 5.0 / 1023;
  return (volts - 0.5) / 0.01;
}

int lightPercent() {
  return map(analogRead(LIGHT), 0, 1023, 0, 100);
}

int batteryPercent() {
  return constrain(map(analogRead(BATTERY), 675, 859, 0, 100), 0, 100);
}

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (batteryPercent() < 20) {
    Serial.println("Battery low");
    digitalWrite(LED, LOW);
  } else {
    int light = lightPercent();
    Serial.print("Light: ");
    Serial.print(light);
    Serial.print("%, temperature: ");
    Serial.println(temperature());

    if (light < 30) {
      digitalWrite(LED, HIGH);
    } else if (light > 40) {
      digitalWrite(LED, LOW);
    }
  }
  delay(1000);
}
```
