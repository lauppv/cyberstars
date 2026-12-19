```cpp
#define MAX_LETTERS 20
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

char line[MAX_LETTERS + 1];
int length = 0;

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

void step(char letter) {
  if (letter == 'F') {
    drive(150, 150);
  } else if (letter == 'B') {
    drive(-150, -150);
  } else {
    return;
  }
  delay(300);
  drive(0, 0);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char letter = Serial.read();
    if (letter == '\n') {
      line[length] = '\0';
      Serial.print("Route: ");
      Serial.println(line);
      for (int i = 0; line[i] != '\0'; i++) {
        step(line[i]);
      }
      length = 0;
    } else if (length < MAX_LETTERS) {
      line[length] = letter;
      length++;
    }
  }
}
```
