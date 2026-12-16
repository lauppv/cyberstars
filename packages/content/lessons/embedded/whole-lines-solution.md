```cpp
#define MAX_LETTERS 20

char line[MAX_LETTERS + 1];
int length = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char letter = Serial.read();
    if (letter == '\n') {
      line[length] = '\0';
      Serial.print("You said: ");
      Serial.println(line);
      length = 0;
    } else if (length < MAX_LETTERS) {
      line[length] = letter;
      length++;
    }
  }
}
```
