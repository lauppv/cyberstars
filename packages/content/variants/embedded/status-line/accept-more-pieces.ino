void field(const char *name, int value, const char *unit) {
  Serial.print(name);
  Serial.print(": ");
  Serial.print(value);
  Serial.print(unit);
}

void setup() {
  Serial.begin(9600);
  field("Battery", 87, "%, ");
  field("temperature", -12, " C, ");
  field("wheels", 6, "");
  Serial.println();
}

void loop() {
}
