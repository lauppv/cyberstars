int sum = 0, check = 0;
bool star = false;
int n = 0;

void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c == '\n') {
    bool good = star && (sum % 256) == check;
    Serial.println(good ? "OK" : "DAMAGED");
    if (good) digitalWrite(13, n == 6);
    sum = check = n = 0;
    star = false;
  } else if (c == '*') {
    star = true;
  } else if (star) {
    check = check * 10 + c - '0';
  } else {
    sum += c;
    n++;
  }
}
